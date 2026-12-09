using EmployeeManagement.API.Common;
using EmployeeManagement.API.Data;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Interfaces;
using EmployeeManagement.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.API.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly ApplicationDbContext _context;

        public EmployeeService(ApplicationDbContext context) { 
            _context = context;
        }
        public bool IsValidExperience(Employee employee)
        {
            decimal maxExperience = employee.Age - 18;
            return employee.Experience <= maxExperience;
        }

        public async Task<List<EmployeeResponseDto>> GetAllEmployeesAsync()
        {   
            var employeeResponse = await _context.Employees.Select(e => new EmployeeResponseDto { 
                Id = e.Id,
                Name = e.Name,
                Age = e.Age,
                Department = e.Department,
                Experience = e.Experience,
                BasicSalary = e.BasicSalary,
            }).ToListAsync();

            return employeeResponse;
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
    }
}
