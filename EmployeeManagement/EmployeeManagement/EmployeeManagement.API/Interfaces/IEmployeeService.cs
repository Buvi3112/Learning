using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Models;
using EmployeeManagement.API.Common;
namespace EmployeeManagement.API.Interfaces
{
    public interface IEmployeeService
    {
        Task<ServiceResult<PaginationEmployeeDto>> GetAllEmployeesAsync(
            int pageNumber, 
            int pageSize, 
            string searchText,
            string department,
            string sortColumn,
            string sortDirection);

        Task<ServiceResult<List<EmployeeResponseDto>>> GetEmployeesForExportAsync(
            string searchText,
            string department
            );

        Task<ServiceResult<byte[]>> ExportEmployeesToExcelAsync(
            string searchText,
            string department
            );

        Task<EmployeeResponseDto?> GetEmployeeByIdAsync(int id);

        Task<ServiceResult<EmployeeResponseDto>> AddEmployeeAsync(CreateEmployeeDto employeeDto);

        Task<ServiceResult<EmployeeResponseDto>> UpdateEmployeeAsync(int id, UpdateEmployeeDto employeeDto);

        Task<ServiceResult<bool>> DeleteEmployeeAsync(int id);

        Task<ServiceResult<List<string>>> GetDepartmentsAsync();

        bool IsValidExperience(Employee employee);
        
    }
}
