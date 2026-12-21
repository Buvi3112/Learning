using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.DTOs
{
    public class PaginationEmployeeDto
    {
        public List<EmployeeResponseDto> Employees { get; set; } = new();

        public int CurrentPageNumber { get; set; }
        
        public int TotalRecordCount { get; set; }

        public int PageSize { get; set; }

        public int TotalPages { get; set; }
    }
}
