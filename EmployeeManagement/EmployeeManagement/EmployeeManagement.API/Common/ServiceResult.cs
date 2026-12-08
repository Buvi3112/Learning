namespace EmployeeManagement.API.Common
{
    public class ServiceResult<T>
    {
        public bool Success { get; set; }
        public String? ErrorMessage { get; set; }
        public T? Data { get; set; }

    }
}
