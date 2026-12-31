using Microsoft.AspNetCore.Identity;
using ReactTaskManager.API.Identity;

namespace ReactTaskManager.API.Services
{
    public class RoleSeedService
    {
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly ILogger<RoleSeedService> _logger;
        private readonly IConfiguration _configuration;

        public RoleSeedService(
            RoleManager<IdentityRole> roleManager,
            UserManager<ApplicationUser> userManager,
            ILogger<RoleSeedService> logger,
            IConfiguration configuration)
        { 
            _roleManager = roleManager;
            _userManager = userManager;
            _logger = logger;
            _configuration = configuration;
        }

        public async Task SeedRolesAsync()
        { 
            
        }
    }
}
