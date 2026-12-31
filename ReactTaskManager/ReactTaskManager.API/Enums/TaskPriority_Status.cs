using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace ReactTaskManager.API.Enums
{
    public enum TaskPriority
    { 
        Low,
        Medium,
        High
    }

    public enum TaskStatus {
        Pending,
        InProgress, 
        Completed
    }
    
}
