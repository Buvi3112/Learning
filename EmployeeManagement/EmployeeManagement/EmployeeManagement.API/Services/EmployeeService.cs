using EmployeeManagement.API.Interfaces;
using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Services
{
    public class EmployeeService : IEmployeeService
    {
        public bool IsValidExperience(Employee employee)
        {
            decimal maxExperience = employee.Age - 18;
            return employee.Experience <= maxExperience;
        }
    }
}
