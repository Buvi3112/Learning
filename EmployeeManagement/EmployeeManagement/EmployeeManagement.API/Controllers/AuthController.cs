using EmployeeManagement.API.Configuration;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using System.Security.Claims;

namespace EmployeeManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthService _authService;
        private readonly JwtSettings _jwtSettings;

        public AuthController(AuthService authService, IOptions<JwtSettings> jwtSettings)
        {
            _authService = authService;
            _jwtSettings = jwtSettings.Value;
        }

        [HttpPost("Register")]
        public async Task<IActionResult> RegisterAsync([FromBody] RegisterDto registerDto)
        {
            var result = await _authService.RegisterAsync(registerDto);
            if (result.Succeeded)
            {
                return Ok(result);
            }
            else
            {
                return BadRequest(result.Errors.Select(e=>e.Description));
            }
        }

        [HttpPost("Login")]
        public async Task<IActionResult> LoginAsync([FromBody] LoginDto loginDto)
        { 
            var result = await _authService.LoginAsync(loginDto);
            if (result.Success)
            {
                Response.Cookies.Append(
                    "access_token", result.Token!,
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = true,
                        SameSite = SameSiteMode.None,
                        Expires = DateTime.UtcNow.AddMinutes(_jwtSettings.ExpiryMinutes)
                    }
                    );
                return Ok(new { message = "Login Successful" });
            }
            else {
                return Unauthorized(new { message = result.ErrorMessage });
            }
        }

        [HttpPost("Logout")]
        [Authorize]
        public IActionResult Logout()
        {
            //var result = await _authService.LoginAsync(loginDto);
            
                Response.Cookies.Delete(
                    "access_token",
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = true,
                        SameSite = SameSiteMode.None,
                    }
                    );
                return Ok(new { message = "Logout Successful" });
            
                //return Unauthorized(new { message = result.ErrorMessage });
            
        }

        [HttpGet("TestAuth")]
        [Authorize(Roles = "Admin")]
        public IActionResult TestAuth()
        {
            return Ok(new
            {
                message = "You are authenticated!",
                userName = User.Identity?.Name
            });
        }

        [HttpGet("Me")]
        [Authorize]
        public IActionResult GetUserData() {
            return Ok(new
            {
                UserId = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier)?.Value,
                UserName = User.Identity?.Name,
                Roles = User.Claims.Where(c => c.Type == ClaimTypes.Role)
                    .Select(c => c.Value).ToList()
            });
        }
    }
}
