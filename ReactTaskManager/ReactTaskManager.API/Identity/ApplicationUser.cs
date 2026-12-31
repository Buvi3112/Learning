using Microsoft.AspNetCore.Identity;
using ReactTaskManager.API.Models;

namespace ReactTaskManager.API.Identity
{
    public class ApplicationUser : IdentityUser
    {
        public ICollection<Tasks> CreatedTasks { get; set; } = new List<Tasks>();

        public ICollection<Tasks> AssignedTasks { get;set; } = new List<Tasks>();
    }
}
