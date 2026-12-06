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
        public IActionResult GetAllEmployees()
        {
            return Ok(employees);
        }

        [HttpGet("{id}")]
        public IActionResult GetEmployeeById(int id)
        {
            Employee? emp = employees.FirstOrDefault(e => e.Id == id);
            return emp == null ? NotFound() : Ok(emp);
        }

        [HttpPost]
        public IActionResult CreateEmployees([FromBody] Employee employee)
        {
                if (_employeeService.IsValidExperience(employee)) {
                    employee.Id = employees.Max(e => e.Id) + 1;
                    employees.Add(employee);
                    return CreatedAtAction(
                        actionName: nameof(GetEmployeeById),
                        routeValues: new { id = employee.Id },
                        value: employee
                        );
                }
                else {
                    return BadRequest(new
                    {
                        message = "Employee experience cannot exceed the maximum possible experience based on age."
                    });
                }
        }
    }
}
