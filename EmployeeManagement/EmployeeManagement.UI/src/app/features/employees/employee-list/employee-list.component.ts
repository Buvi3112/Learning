import { Component, inject, OnInit } from '@angular/core';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../models/employee.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {

  private employeeService = inject(EmployeeService);
  employees: Employee[] = [];
  loading: boolean = false;
  errorMessage: string = '';
  deleteErrorMessage: string = '';
  searchText: string='';
  filteredEmployees:Employee[]=[];
  selectedDepartment:string="All Departments";
  departments:string[]=[];
  currentPage = 1;
  pageSize = 5;
  paginatedEmployees : Employee[] = [];
  totalPages = 0;

  getEmployees(){
    this.employeeService.getEmployees().subscribe({
      next : (data) => {
        this.loading = false;
        this.employees = data;
        this.filteredEmployees = data;
        this.departments = this.employees.map((emp) => {
          return emp.department;
        });
        this.getTotalPages();
        this.departments.unshift("All Departments");
        const uniqueDepartments = new Set(this.departments);
        this.departments = Array.from(uniqueDepartments);
        this.currentPage = 1;
        this.calculatePaginatedEmployee();
      },
      error : (err) => {
        this.loading=false;
        this.errorMessage = err.message;
        console.log(err);
      }
    });
  }
  ngOnInit():void{
    this.loading = true;
    this.getEmployees();
  }

  filterEmployee(e:Event){
    this.searchText = (e.target instanceof HTMLInputElement) ? e.target.value : this.searchText;
    this.selectedDepartment = (e.target instanceof HTMLSelectElement) ? e.target.value : this.selectedDepartment;
    const txt = this.searchText.trim().toLowerCase()
    this.filteredEmployees = this.employees.filter((emp) => {
      return ((emp.name.toLowerCase().includes(txt) || emp.department.toLowerCase().includes(txt)) && (emp.department === this.selectedDepartment || this.selectedDepartment === "All Departments"))
    })
    this.currentPage = 1;
    this.getTotalPages();
    this.calculatePaginatedEmployee();
  }

  calculatePaginatedEmployee(){
    const startIndex = (this.currentPage-1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedEmployees = this.filteredEmployees.slice(startIndex, endIndex);
  }

  previousPage(){
    if (this.currentPage > 1){
      this.currentPage -= 1;
    }
    this.calculatePaginatedEmployee();
  }

  nextPage(){
    if (this.currentPage < this.totalPages){
      this.currentPage += 1;
    }
    this.calculatePaginatedEmployee();
  }

  getTotalPages(){
    this.totalPages = Math.ceil(this.filteredEmployees.length / this.pageSize);
  }

  onDeleteEmployee(id : number){
    const confirmDelete = confirm("Are you sure you want to delete employee : " + id);
    if (confirmDelete){
      this.employeeService.deleteEmployee(1).subscribe({
        next: (data) => {
          this.getEmployees();
        },
        error:(err)=>{
          this.deleteErrorMessage = err.error.message || "Unable to Delete Employee";
          console.log(err);
        }
      })
    }
  }

}
