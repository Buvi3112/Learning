using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Models;
using EmployeeManagement.API.Common;
namespace EmployeeManagement.API.Interfaces
{
    public interface IEmployeeService
    {
        Task<List<EmployeeResponseDto>> GetAllEmployeesAsync();

        Task<EmployeeResponseDto?> GetEmployeeByIdAsync(int id);

        Task<ServiceResult<EmployeeResponseDto>> AddEmployeeAsync(CreateEmployeeDto employeeDto);

        bool IsValidExperience(Employee employee);
        
    }
}
