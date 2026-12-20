import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { EmployeeService } from '../../../core/services/employee.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CreateEmployee, Employee } from '../../../models/employee.model';
import { ToastNotificationComponent } from '../../../shared/toast-notification/toast-notification.component';
import { ToastService } from '../../../core/services/toast.service';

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
  private formBuilder = inject(NonNullableFormBuilder);
  private employeeService = inject(EmployeeService);
  private activatedRoute = inject(ActivatedRoute);
  private toastService = inject(ToastService);
  private route = inject(Router);
  employeeId : number | null = null;
  isEditMode = false;
  isViewMode = false;
  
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

  ngOnInit(){
    const url = this.activatedRoute.snapshot.url[0].path;
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id !== null){
      this.employeeId = Number(id);
      if (Number.isInteger(this.employeeId) && this.employeeId > 0){
        this.employeeService.getEmployeeById(this.employeeId).subscribe({
          next: (emp) => {
            this.employeeForm.patchValue(emp);
            if (url === "edit-employee"){
              this.isEditMode = true;
            }else if (url === "view-employee"){
              this.employeeForm.disable();
              this.isViewMode = true;
            }
          },
          error: (err) => {
            console.log(err);
          }
        })
      }
    }
  }

  updateEmployee(employee : CreateEmployee){
    if (this.employeeId === null){
      return;
    }
    const newEmployee :Employee = {
      ...employee,
      id : this.employeeId
    }
    this.employeeService.updateEmployee(newEmployee).subscribe({
      next : (data) => {
        this.employeeForm.reset();
        this.route.navigate(['/employees']);
        this.toastService.show("Changes Updated Successfully", 'success');
      },
      error : (err) => {
        console.log(err);
        this.toastService.show("Failed to save Employee. please try again " , 'error');
      },
    })
  }

  addEmployee(employee:CreateEmployee){
    this.employeeService.addEmployee(employee).subscribe({
      next : (data) => {
        this.employeeForm.reset();
        this.route.navigate(['/employees']);
        this.toastService.show("Changes Added Successfully", 'success'); 
      },
      error : (err) => {
        console.log(err);
        this.toastService.show("Failed to save Employee. please try again", 'error');
      },
    })
  }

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
      if (this.isEditMode){
        this.updateEmployee(newEmployee);
      }else{
        this.addEmployee(newEmployee);
      }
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
    this.employeeForm.reset();
    this.route.navigate(['/employees']);
  }

}
