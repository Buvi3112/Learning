using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Identity;
using Microsoft.AspNetCore.Identity;

namespace EmployeeManagement.API.Services
{
    public class AuthService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly JwtTokenService _jwtTokenService;
        private readonly ILogger<AuthService> _logger;
        public AuthService(
            UserManager<ApplicationUser> userManager, 
            JwtTokenService jwtTokenService,
            ILogger<AuthService> logger) { 
            _userManager = userManager;
            _jwtTokenService = jwtTokenService;
            _logger = logger;
        }

        public async Task<IdentityResult> RegisterAsync(RegisterDto registerDto) {
            var applicationUser = new ApplicationUser {
                UserName = registerDto.UserName,
                Email = registerDto.Email,
                PhoneNumber = registerDto.PhoneNumber,
            };
            var result = await _userManager.CreateAsync(applicationUser, registerDto.Password);
            if (result.Succeeded)
            {
                var roleResult = await _userManager.AddToRoleAsync(applicationUser, "Employee");
                if (!roleResult.Succeeded)
                {
                    var deletedUser = await _userManager.DeleteAsync(applicationUser);
                    _logger.LogError("Unable to assign Employee role to {User} : {Error}",
                    applicationUser.UserName,
                    roleResult.Errors.Select(e => e.Description));
                    if (!deletedUser.Succeeded)
                    {
                        _logger.LogError("Unable to delete {User} : {Error}",
                        applicationUser.UserName,
                        deletedUser.Errors.Select(e => e.Description));
                    }
                    return IdentityResult.Failed(roleResult.Errors.ToArray());
                }
            }
            else {
                _logger.LogError("Unable to Register {User} : {Error}",
                    applicationUser.UserName,
                    result.Errors.Select(e => e.Description));
            }
            return result;
        }

        public async Task<LoginResponseDto> LoginAsync(LoginDto loginDto)
        {
            var user = await _userManager.FindByNameAsync(loginDto.UserName);
            if (user != null)
            {
                var isLockedOut = await _userManager.IsLockedOutAsync(user);
                if (isLockedOut)
                {
                    return new LoginResponseDto
                    {
                        Success = false,
                        ErrorMessage = "Account is temporarily locked. Please try again later."
                    };
                }
                var passwordStatus = await _userManager.CheckPasswordAsync(user, loginDto.Password);
                if (!passwordStatus)
                {
                    await _userManager.AccessFailedAsync(user);
                    if (await _userManager.IsLockedOutAsync(user))
                    {
                        return new LoginResponseDto
                        {
                            Success = false,
                            ErrorMessage = "Account is temporarily locked. Please try again later."
                        };
                    }
                    else
                    {
                        return new LoginResponseDto
                        {
                            Success = false,
                            ErrorMessage = "Username or Password is Incorrect"
                        };
                    }
                }
                else
                {
                    await _userManager.ResetAccessFailedCountAsync(user);
                    var roles = await _userManager.GetRolesAsync(user);
                    return new LoginResponseDto
                    {
                        Success = true,
                        Token = _jwtTokenService.GenerateToken(user.Id, user.UserName!, roles)
                    };
                }
            }
            return new LoginResponseDto
            {
                Success = false,
                ErrorMessage = "Username or Password is Incorrect"
            };
        }
    }
}
