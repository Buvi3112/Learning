using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Interfaces;
using EmployeeManagement.API.Models;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeesController : ControllerBase
    {
        private readonly IEmployeeService _employeeService;

        public EmployeesController(IEmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        private static readonly List<Employee> employees =
                [
                    new () { Id=1, Name="David", Age=28, Department="IT", Experience=4.5m , BasicSalary=45000m},
                    new () { Id=2, Name="John", Age=32, Department="HR", Experience=7m , BasicSalary=55000m},
                    new () { Id=3, Name="Sarah", Age=25, Department="Finance", Experience=2.5m , BasicSalary=35000m}
                ];

        [HttpGet]
        public async Task<IActionResult> GetAllEmployees()
        {
            return Ok(await _employeeService.GetAllEmployeesAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetEmployeeById(int id)
        {
            var emp = await _employeeService.GetEmployeeByIdAsync(id);
            return emp == null ? NotFound() : Ok(emp);
        }

        [HttpPost]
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
            else {
                return BadRequest(result.ErrorMessage);
            }
        }
    }
}
