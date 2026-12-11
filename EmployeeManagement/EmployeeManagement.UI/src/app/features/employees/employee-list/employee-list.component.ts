import { Component, inject, OnInit } from '@angular/core';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {

  private employeeService = inject(EmployeeService);
  employees: Employee[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  ngOnInit():void{
    this.loading = true;
    this.employeeService.getEmployees().subscribe({
      next : (data) => {
        this.loading = false;
        this.employees = data;
      },
      error : (err) => {
        this.loading=false;
        this.errorMessage = err.message;
        console.log(err);
      }
    })
  }

}
