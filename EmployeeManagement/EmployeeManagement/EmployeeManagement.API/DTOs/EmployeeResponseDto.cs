namespace EmployeeManagement.API.DTOs
{
    public class EmployeeResponseDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int Age { get; set; }
        public string Department { get; set; } = string.Empty;
        public decimal Experience { get; set; }
        public decimal BasicSalary { get; set; }
    }
}
