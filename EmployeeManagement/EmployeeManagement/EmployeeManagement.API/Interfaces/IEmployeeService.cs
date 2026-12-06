using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Interfaces
{
    public interface IEmployeeService
    {
        bool IsValidExperience(Employee employee);
        
    }
}
