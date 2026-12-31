using ReactTaskManager.API.Enums;
using ReactTaskManager.API.Identity;
using ReactTaskManager.API.Validations;
using System.ComponentModel.DataAnnotations;
using TaskStatus = ReactTaskManager.API.Enums.TaskStatus;

namespace ReactTaskManager.API.Models
{
    public class Tasks
    {
        
        public int Id { get; set; }

        [Required(ErrorMessage = "Title is Required")]
        [MinLength(3, ErrorMessage = "Minimum 3 characters are required")]
        [MaxLength(100, ErrorMessage = "Maximum 100 characters are accepted")]
        public required string Title { get; set; }

        [MaxLength(500, ErrorMessage = "Maximum 500 characters are accepted")]
        public string? Description { get; set; }

        [Required(ErrorMessage = "Priority is Required")]
        [EnumDataType(typeof(TaskPriority), ErrorMessage = "Priority must be Low, Medium, or High.")]
        public required TaskPriority Priority { get; set; }

        [Required(ErrorMessage = "Status is Required")]
        [EnumDataType(typeof(TaskStatus), ErrorMessage = "Status must be Pending, InProgress, Completed")]
        public required TaskStatus Status { get; set; }
        
        [NotInPastDates(ErrorMessage = "Due date must be today or a future date.")]
        public DateOnly DueDate { get; set; }
        
        [Required]
        public required DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }

        public string CreatedByUserId { get; set; } = string.Empty;
        public ApplicationUser CreateByUser { get; set; } = null!;

        [Required(ErrorMessage = "Assigned User is Required")]
        public string AssignedToUserId { get; set; } = string.Empty;
        public ApplicationUser AssignedToUser { get; set; } = null!;
    }
}
