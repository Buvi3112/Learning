using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.API.DTOs
{
    public class RegisterDto
    {
        [Required]
        [MaxLength(50, ErrorMessage = "UserName should not exceed 50 characters.")]
        public required string UserName { get; set; }
        [Required]
        [MinLength(8, ErrorMessage = "Password must be at least 8 characters.")]
        public required string Password { get; set; }
        [Required]
        [EmailAddress]
        [MaxLength(256)]
        public required string Email { get; set; }
        [Required]
        [Compare(nameof(Password), ErrorMessage = "Password do not match")]
        public required string ConfirmPassword { get; set; }
        [Phone(ErrorMessage = "Please enter a valid Phone Number")]
        public string? PhoneNumber { get; set; }

    }
}
