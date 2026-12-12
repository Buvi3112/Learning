import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { EmployeeService } from '../../../core/services/employee.service';
import { Router, RouterLink } from '@angular/router';

export const checkValidExperience : ValidatorFn = (
    group : AbstractControl
  ): ValidationErrors | null => {
    const age = group.get('age')?.value;
    const experience = group.get('experience')?.value;

    if (age == null || experience == null){
      return null;
    }
    return ((age - 18) >= experience) ? null : {experienceInvalid : true};
  };

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent{
  showSuccessMessage = false;
  private formBuilder = inject(NonNullableFormBuilder);
  private employeeService = inject(EmployeeService);
  private route = inject(Router);
  
    employeeForm = this.formBuilder.group({
      name : ['', [Validators.required,
              Validators.minLength(3),
              Validators.maxLength(50)]],
      age : [18, [Validators.required,
              Validators.min(18),
              Validators.max(65)]],
      department : ['', [Validators.required,
                      Validators.maxLength(30)]],
      experience : [0, [Validators.required,
                      Validators.min(0),
                      Validators.max(50)]],
      basicSalary : [1, [Validators.required,
                      Validators.min(1),
                      Validators.max(1000000)]]
    },
  {
    validators : checkValidExperience
  });

    onFormSubmit(){
      if (this.employeeForm.valid){
        const formValue = this.employeeForm.getRawValue();
        const newEmployee = {
          name : formValue.name,
          age : formValue.age,
          department : formValue.department,
          experience : formValue.experience,
          basicSalary : formValue.basicSalary
        };
      this.employeeService.addEmployee(newEmployee).subscribe({
        next : (data) => {
          this.showSuccessMessage = true;
          setTimeout(() => {
            this.showSuccessMessage = false;
            this.route.navigate(['/employees']);
          }, 3000)
          this.employeeForm.reset();
        },
        error : (err) => {
          console.log(err);
        },
      })
      }
      else{
        this.employeeForm.markAllAsTouched();
      }
      
    }

    checkFormValid(param:string, validateParam:string){
      const formParam = this.employeeForm.get(param);
      if (!formParam){
        return false;
      }
      return (formParam?.touched && formParam.hasError(validateParam));
    }

    onCancel() {
      this.showSuccessMessage = false;
      this.employeeForm.reset();
    }

}
