using System.ComponentModel.DataAnnotations;
using System.Diagnostics.Eventing.Reader;

namespace ReactTaskManager.API.Validations
{
    [AttributeUsage(AttributeTargets.Property | AttributeTargets.Field, AllowMultiple = false)]
    public class NotInPastDates : ValidationAttribute
    {
        private static readonly TimeZoneInfo IstZone = TimeZoneInfo.FindSystemTimeZoneById("Asia/Kolkata");

        public bool AllowToday { get; set; } = true;

        protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
        {
            if (value is not DateOnly incomingDate)
                return ValidationResult.Success;

            var today = DateOnly.FromDateTime(TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, IstZone));
            bool isInValid = AllowToday ? incomingDate < today : incomingDate <= today;

            return isInValid ? new ValidationResult(ErrorMessage ?? "Date cannot be in the past.")
                             : ValidationResult.Success;
        }
    }
}
