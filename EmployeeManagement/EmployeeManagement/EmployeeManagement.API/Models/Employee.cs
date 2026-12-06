using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.API.Models
{
    public class Employee
    {
        public int Id { get; set; }

        [Required]
        [StringLength(50, MinimumLength =3)]
        public string Name { get; set; } = string.Empty;

        [Range(18, 65)]
        public int Age { get; set; }

        [Required]
        [StringLength(30)]
        public string Department { get; set; } = string.Empty;

        [Range(0,50)]
        public decimal Experience { get; set; }

        [Range(typeof(decimal), "0.01", "1000000")]
        public decimal BasicSalary { get; set; }

    }
}
