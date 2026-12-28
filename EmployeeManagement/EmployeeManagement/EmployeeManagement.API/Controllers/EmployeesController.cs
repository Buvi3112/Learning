using EmployeeManagement.API.Common;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Interfaces;
using EmployeeManagement.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class EmployeesController : ControllerBase
    {
        private readonly IEmployeeService _employeeService;

        public EmployeesController(IEmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        [HttpGet]
        [Authorize(Roles = "Admin,Employee")]
        public async Task<IActionResult> GetAllEmployees(
            [FromQuery] int pageNumber = 1,
            [FromQuery] int pageSize = 5,
            [FromQuery] string searchText = "",
            [FromQuery] string department = "All Departments",
            [FromQuery] string sortColumn = "id",
            [FromQuery] string sortDirection = "asc")
        {
            var result = await _employeeService.GetAllEmployeesAsync(pageNumber, pageSize, searchText, department, sortColumn, sortDirection);
            if (result.Success)
            {
                return Ok(result);
            }
            else
            {
                return BadRequest(result.ErrorMessage);
            }
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Admin,Employee")]
        public async Task<IActionResult> GetEmployeeById(int id)
        {
            var emp = await _employeeService.GetEmployeeByIdAsync(id);
            return emp == null ? NotFound() : Ok(emp);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateEmployees([FromBody] CreateEmployeeDto createEmployeeDto)
        {
            var result = await _employeeService.AddEmployeeAsync(createEmployeeDto);
            if (result.Success)
            {
                return CreatedAtAction(
                         actionName: nameof(GetEmployeeById),
                         routeValues: new { id = result.Data!.Id },
                         value: result.Data
                         );
            }
            else
            {
                return BadRequest(result.ErrorMessage);
            }
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateEmployee(int id, UpdateEmployeeDto employeeDto)
        {
            var result = await _employeeService.UpdateEmployeeAsync(id, employeeDto);
            if (result.Success)
            {
                return Ok(result.Data);
            }
            return StatusCode(result.StatusCode, result.ErrorMessage);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            var result = await _employeeService.DeleteEmployeeAsync(id);
            if (result.Success)
            {
                return Ok(result.Data);
            }
            return StatusCode(result.StatusCode, result.ErrorMessage);
        }

        [HttpGet("departments")]
        [Authorize(Roles = "Admin,Employee")]
        public async Task<IActionResult> GetDepartmentsAsync()
        {
            var result = await _employeeService.GetDepartmentsAsync();
            return result.Success ? Ok(result) : StatusCode(result.StatusCode, result);
        }

        [HttpGet("Export")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetEmployeesForExportAsync(
            [FromQuery] string searchText = "",
            [FromQuery] string department = "All Departments")
        {
            var result = await _employeeService.GetEmployeesForExportAsync(searchText, department);
            return result.Success ? Ok(result) : StatusCode(result.StatusCode, result);
        }

        [HttpGet("Export-Excel")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> ExportEmployeesToExcelAsync(
            [FromQuery] string searchText = "",
            [FromQuery] string department = "All Departments"
            )
        {
            var result = await _employeeService.ExportEmployeesToExcelAsync(searchText, department);
            if (result.Success && result.Data != null) {
                return File(result.Data,
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    "Employees.xlsx"
                    );
            }
            else {
                return StatusCode(result.StatusCode, result);
            }
        }
    }
}
