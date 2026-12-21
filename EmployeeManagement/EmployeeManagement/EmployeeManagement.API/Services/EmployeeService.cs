using ClosedXML.Excel;
using EmployeeManagement.API.Common;
using EmployeeManagement.API.Data;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Interfaces;
using EmployeeManagement.API.Models;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace EmployeeManagement.API.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly ApplicationDbContext _context;
        private readonly ILogger<EmployeeService> _logger;

        public EmployeeService(ApplicationDbContext context, ILogger<EmployeeService> logger) { 
            _context = context;
            _logger = logger;
        }
        public bool IsValidExperience(Employee employee)
        {
            decimal maxExperience = employee.Age - 18;
            return employee.Experience <= maxExperience;
        }

        public IQueryable<Employee> GetQueryForEmployees(string searchText, string department) 
        {
            IQueryable<Employee> query = _context.Employees.AsQueryable();
            if (!string.IsNullOrWhiteSpace(searchText))
            {
                searchText = searchText.Trim();
                query = query.Where(emp =>
                emp.Department.Contains(searchText) ||
                emp.Name.Contains(searchText));
            }
            if (!string.IsNullOrWhiteSpace(department) && department != "All Departments")
            {
                query = query.Where(emp => emp.Department.ToLower() == department.ToLower());
            }
            return query;
        }

        public async Task<ServiceResult<PaginationEmployeeDto>> GetAllEmployeesAsync(
            int pageNumber, 
            int pageSize,
            string searchText,
            string department,
            string sortColumn,
            string sortDirection)
        {
            if (pageNumber >= 1 && (pageSize >= 1 && pageSize <= 100))
            {
                IQueryable<Employee> query = GetQueryForEmployees(searchText, department);
                var totalRecord = await query.CountAsync();
                var isDescending = string.Equals(sortDirection?.Trim(),
                    "desc",
                    StringComparison.OrdinalIgnoreCase);
                query = (sortColumn?.Trim().ToLower()) switch {
                    "department" => isDescending 
                    ? query.OrderByDescending(e=>e.Department).ThenByDescending(e=>e.Id) 
                    : query.OrderBy(e => e.Department).ThenBy(e => e.Id),

                    "name" => isDescending
                    ? query.OrderByDescending(e => e.Name).ThenByDescending(e => e.Id)
                    : query.OrderBy(e => e.Name).ThenBy(e => e.Id),

                    "age" => isDescending
                    ? query.OrderByDescending(e => e.Age).ThenByDescending(e => e.Id)
                    : query.OrderBy(e => e.Age).ThenBy(e => e.Id),

                    "basicsalary" => isDescending
                    ? query.OrderByDescending(e => e.BasicSalary).ThenByDescending(e => e.Id)
                    : query.OrderBy(e => e.BasicSalary).ThenBy(e => e.Id),

                    "experience" => isDescending
                    ? query.OrderByDescending(e => e.Experience).ThenByDescending(e => e.Id)
                    : query.OrderBy(e => e.Experience).ThenBy(e => e.Id),

                    _ => query.OrderBy(e => e.Id)
                };
                var skipCount = (pageNumber - 1) * pageSize;
                var employeeResponse = await query
                    .Skip(skipCount).Take(pageSize)
                    .Select(emp => new EmployeeResponseDto { 
                        Id = emp.Id,
                        Name = emp.Name,
                        Department = emp.Department,
                        Experience = emp.Experience,
                        Age = emp.Age,
                        BasicSalary = emp.BasicSalary,
                    })
                    .ToListAsync();
                return new ServiceResult<PaginationEmployeeDto>
                {
                    Success = true,
                    StatusCode = 200,
                    Data = new PaginationEmployeeDto
                    {
                        Employees = employeeResponse,
                        TotalPages = (int)Math.Ceiling((double)totalRecord / pageSize),
                        CurrentPageNumber = pageNumber,
                        PageSize = pageSize,
                        TotalRecordCount = totalRecord,
                    }
                };

            }
            else {
                return new ServiceResult<PaginationEmployeeDto>
                {
                    Success = false,
                    StatusCode = 400,
                    ErrorMessage = "Invalid pagination parameters. Page number must be at least 1 and page size must be between 1 and 100."
                };
            }
        }

        public async Task<ServiceResult<List<EmployeeResponseDto>>> GetEmployeesForExportAsync(
            string searchText,
            string department)
        {
            try {
                IQueryable<Employee> query = GetQueryForEmployees(searchText, department);
                var employeeResponse = await query
                    .Select(emp => new EmployeeResponseDto
                    {
                        Id = emp.Id,
                        Name = emp.Name,
                        Department = emp.Department,
                        Experience = emp.Experience,
                        Age = emp.Age,
                        BasicSalary = emp.BasicSalary,
                    })
                    .ToListAsync();
                return new ServiceResult<List<EmployeeResponseDto>>
                {
                    Success = true,
                    StatusCode = 200,
                    Data = employeeResponse
                }; 
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to retrieve employees for export.");
                return new ServiceResult<List<EmployeeResponseDto>>
                {
                    Success = false,
                    StatusCode = 500,
                    ErrorMessage = "Unable to retrieve Employees."
                };
            }
        }

        public async Task<ServiceResult<byte[]>> ExportEmployeesToExcelAsync(
            string searchText,
            string department
            )
        {
            try
            {
                IQueryable<Employee> query = GetQueryForEmployees(searchText, department);
                var employeeResponse = await query
                    .Select(emp => new EmployeeResponseDto
                    {
                        Id = emp.Id,
                        Name = emp.Name,
                        Department = emp.Department,
                        Experience = emp.Experience,
                        Age = emp.Age,
                        BasicSalary = emp.BasicSalary,
                    })
                    .ToListAsync();

                using var workBook = new XLWorkbook();
                var workSheet = workBook.Worksheets.Add("Employees");

                string[] headers = ["Id", "Name", "Age", "Department", "Experience", "BasicSalary"];
                for (int col = 0; col < headers.Length; col++) {
                    var cell = workSheet.Cell(1, col + 1);
                    cell.Value = headers[col];
                    cell.Style.Font.Bold = true;
                    cell.Style.Font.Italic = true;
                    cell.Style.Fill.BackgroundColor = XLColor.DarkBrown;
                    cell.Style.Font.FontColor = XLColor.White;
                }

                workSheet.Cell(2, 1).InsertData(employeeResponse);
                workSheet.Column(5).Style.NumberFormat.Format = "0.00";
                workSheet.Column(6).Style.NumberFormat.Format = "#,##0.00";

                workSheet.Columns().AdjustToContents();

                using var stream = new MemoryStream();
                workBook.SaveAs(stream);
                byte[] excelData = stream.ToArray();
                return new ServiceResult<byte[]>
                {
                    StatusCode = 200,
                    Success = true,
                    Data = excelData
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to retrieve employees for export.");
                return new ServiceResult<byte[]>
                {
                    Success = false,
                    StatusCode = 500,
                    ErrorMessage = "Unable to retrieve Employees."
                };
            }
        }

        public async Task<EmployeeResponseDto?> GetEmployeeByIdAsync(int id)
        {
            var employeeResponse = await _context.Employees.Where(e => e.Id == id).Select(
                e => new EmployeeResponseDto { 
                    Id=e.Id,
                    Name=e.Name,
                    Age=e.Age,
                    Department=e.Department,
                    Experience=e.Experience,
                    BasicSalary=e.BasicSalary,
                }).FirstOrDefaultAsync();

            return employeeResponse;
        }

        public async Task<ServiceResult<EmployeeResponseDto>> AddEmployeeAsync(CreateEmployeeDto employeeDto)
        {
            var employee = new Employee
            {
                Name = employeeDto.Name,
                Age = employeeDto.Age,
                Department = employeeDto.Department,
                Experience = employeeDto.Experience,
                BasicSalary = employeeDto.BasicSalary,
            };
            if (IsValidExperience(employee)) {
                _context.Employees.Add(employee);
                await _context.SaveChangesAsync();
                return new ServiceResult<EmployeeResponseDto>
                {
                    Success = true,
                    StatusCode = 201,
                    Data = new EmployeeResponseDto
                    {
                        Id = employee.Id,
                        Name = employee.Name,
                        Age = employee.Age,
                        Department = employee.Department,
                        Experience = employee.Experience,
                        BasicSalary = employee.BasicSalary,
                    }
                };


            }
            else {
                return new ServiceResult<EmployeeResponseDto>
                {
                    Success = false,
                    StatusCode = 400,
                    ErrorMessage = "Employee experience cannot exceed the maximum possible experience based on age."
                };
            }
        }

        public async Task<ServiceResult<EmployeeResponseDto>> UpdateEmployeeAsync(int id, UpdateEmployeeDto employeeDto)
        {
            var employee = await _context.Employees.FindAsync(id);

            if (employee == null) {
                return new ServiceResult<EmployeeResponseDto>
                {
                    Success = false,
                    StatusCode = 404,
                    ErrorMessage = "Employee not found."
                };
            }

            employee.Name = employeeDto.Name;
            employee.Age = employeeDto.Age;
            employee.Department = employeeDto.Department;
            employee.Experience = employeeDto.Experience;
            employee.BasicSalary = employeeDto.BasicSalary;

            if (IsValidExperience(employee)) 
            { 
                await _context.SaveChangesAsync();
                return new ServiceResult<EmployeeResponseDto>
                {
                    Success = true,
                    StatusCode = 200,
                    Data = new EmployeeResponseDto
                    {
                        Id = employee.Id,
                        Name = employee.Name,
                        Department = employee.Department,
                        Experience = employee.Experience,
                        BasicSalary = employee.BasicSalary,
                    }
                };
            }
            else
            {
                return new ServiceResult<EmployeeResponseDto>
                {
                    Success = false,
                    StatusCode = 400,
                    ErrorMessage = "Employee experience cannot exceed the maximum possible experience based on age."
                };
            }
        }

        public async Task<ServiceResult<bool>> DeleteEmployeeAsync(int id) { 
            var employee = await _context.Employees.FindAsync(id);

            if (employee == null)
            {
                return new ServiceResult<bool> { 
                    Success = false,
                    StatusCode = 404,
                    ErrorMessage = "Employee not Found"
                };
            }
            else { 
                _context.Employees.Remove(employee);
                await _context.SaveChangesAsync();
                return new ServiceResult<bool>
                {
                    Success = true,
                    StatusCode = 200,
                    Data = true
                };
            }
        }

        public async Task<ServiceResult<List<string>>> GetDepartmentsAsync() {
            try
            {
                var departments = await _context.Employees
                    .Where(e => !string.IsNullOrWhiteSpace(e.Department))
                    .Select(e => e.Department)
                    .Distinct()
                    .ToListAsync();

                return new ServiceResult<List<string>>
                {
                    Success = true,
                    StatusCode = 200,
                    Data = departments
                };
            }
            catch (Exception ex) {
                _logger.LogError(ex, "Failed to retrieve distinct department names from the database.");
                return new ServiceResult<List<string>>
                {
                    Success = false,
                    StatusCode = 500,
                    ErrorMessage = "Unable to retrieve departments."
                };
            }
            
        }

    }
}
