import { Component, computed, inject, OnInit } from '@angular/core';
import { EmployeeService } from '../../../core/services/employee.service';
import { CreateEmployee, Employee } from '../../../models/employee.model';
import { RouterLink } from '@angular/router';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { ToastNotificationComponent } from '../../../shared/toast-notification/toast-notification.component';
import { NotificationType, ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink, ConfirmDialogComponent],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {

  private employeeService = inject(EmployeeService);
  toastService = inject(ToastService);
  employees: Employee[] = [];
  loading: boolean = false;
  errorMessage: string = '';
  searchText: string='';
  filteredEmployees:Employee[]=[];
  selectedDepartment:string="All Departments";
  departments:string[]=[];
  currentPage = 1;
  pageSize = 5;
  paginatedEmployees : Employee[] = [];
  totalPages = 0;
  sortColumn:string="";
  sortDirection:'asc'|'desc' = 'asc';
  title="Delete Employee";
  message="Are you sure you want to delete the Employee data ?";
  showConfirmationPopup:boolean=false;
  deleteEmployee:number|null=null;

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
        this.onSort("");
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
    this.onSort("");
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
    this.showConfirmationPopup = true;
    this.deleteEmployee = id;
  }

  onConfirmDelete(){
    if (this.deleteEmployee !== null){
      this.employeeService.deleteEmployee(this.deleteEmployee).subscribe({
        next: (data) => {
          this.getEmployees();
          this.toastService.show("Changes applied Successfully", 'success')
          this.deleteEmployee = null;
          this.showConfirmationPopup = false;
        },
        error:(err)=>{
          this.toastService.show("Failed to Delete Employee. Please try again", 'error')
          console.log(err);
        }
      })
    }
    
  }

  onCancelDelete(){
    this.showConfirmationPopup = false;
    this.deleteEmployee = null;
  }

  onSort(col:string){
    if (col !== ""){
      this.sortDirection = (this.sortDirection === 'asc' && this.sortColumn !== "" && this.sortColumn === col) ? 'desc' : 'asc';
      this.sortColumn = col;
    }
    if (this.sortColumn !== ""){
      const sortKey = this.sortColumn as keyof Employee;
      this.filteredEmployees = [...this.filteredEmployees].sort((a,b) => {
        const comparison = typeof a[sortKey] === "string" ? 
          (String(a[sortKey])).localeCompare(String(b[sortKey])) : 
          Number(a[sortKey]) - Number(b[sortKey]);
        return this.sortDirection === 'asc' ? comparison : -comparison;
      })
    }
    this.calculatePaginatedEmployee();
  }


}
