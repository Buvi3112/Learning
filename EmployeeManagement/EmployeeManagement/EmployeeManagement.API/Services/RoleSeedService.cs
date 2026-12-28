using DocumentFormat.OpenXml.Spreadsheet;
using EmployeeManagement.API.Identity;
using Microsoft.AspNetCore.Identity;

namespace EmployeeManagement.API.Services
{
    public class RoleSeedService
    {
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly ILogger<RoleSeedService> _logger;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IConfiguration _configuration;

        public RoleSeedService(
            RoleManager<IdentityRole> roleManager, 
            ILogger<RoleSeedService> logger,
            UserManager<ApplicationUser> userManager,
            IConfiguration configuration)
        { 
            _roleManager = roleManager;
            _logger = logger;
            _userManager = userManager;
            _configuration = configuration;
        }

        public async Task SeedRolesAsync()
        {
            string[] roles = ["Admin", "Employee"];
            for (var i = 0; i < roles.Length; i++)
            {
                var roleExists = await _roleManager.RoleExistsAsync(roles[i]);
                if (!roleExists)
                {
                    var result = await _roleManager.CreateAsync(new IdentityRole(roles[i]));
                    if (!result.Succeeded) {
                        _logger.LogError("Unable to create {Role} : {Error}",
                            roles[i],
                            string.Join(", ", result.Errors.Select(e => e.Description)));
                    }
                }
            }
        }

        public async Task AssignAdminRoleAsync(ApplicationUser user, bool deleteUserOnFailure) {
            var roleUpdate = await _userManager.AddToRoleAsync(user, "Admin");
            if (!roleUpdate.Succeeded)
            {
                _logger.LogError("Unable to assign Admin role to {User} : {Error}",
                user.UserName,
                string.Join(", ", roleUpdate.Errors.Select(e => e.Description)));
                if (deleteUserOnFailure) {
                    var deletedUser = await _userManager.DeleteAsync(user);
                    if (!deletedUser.Succeeded)
                    {
                        _logger.LogError("Unable to delete {User} : {Error}",
                        user.UserName,
                        deletedUser.Errors.Select(e => e.Description));
                        throw new InvalidOperationException($"Unable to delete {user.UserName} : {string.Join(", ", deletedUser.Errors.Select(e => e.Description))}");
                    }
                }
                throw new InvalidOperationException($"Unable to assign Admin role to {user.UserName} : {string.Join(", ", roleUpdate.Errors.Select(e => e.Description))}");
            }
        }

        public async Task SeedAdminAsync()
        {
            var password = _configuration["AdminAccount:Password"];
            var applicationUser = new ApplicationUser
            {
                UserName = _configuration.GetValue<string>("AdminAccount:UserName"),
                Email = _configuration["AdminAccount:Email"]
            };
            if (string.IsNullOrWhiteSpace(_configuration["AdminAccount:UserName"]) ||
                string.IsNullOrWhiteSpace(_configuration["AdminAccount:Password"])||
                string.IsNullOrWhiteSpace(_configuration["AdminAccount:Email"]))
            {
                throw new InvalidOperationException("Admin account configuration is missing.");
            }
            var user = await _userManager.FindByNameAsync(applicationUser.UserName!);
            if (user == null)
            {
                var result = await _userManager.CreateAsync(applicationUser, password!);
                if (result.Succeeded)
                {
                    await AssignAdminRoleAsync(applicationUser, true);
                }
                else
                {
                    var errors = string.Join(", ", result.Errors.Select(e => e.Description));

                    _logger.LogError("Unable to register {User}: {Error}", applicationUser.UserName, errors);

                    throw new InvalidOperationException($"Unable to Register {applicationUser.UserName} : {errors}");
                }
            }
            else {
                var userRole = await _userManager.IsInRoleAsync(user, "Admin");
                if (!userRole)
                {
                    await AssignAdminRoleAsync(user, false);
                }
            }
        }

    }
}
