import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee, PaginationEmployee, ServiceResult } from '../../../models/employee.model';
import { RouterLink } from '@angular/router';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { ToastService } from '../../../core/services/toast.service';
import { catchError, debounce, of, startWith, Subject, switchMap, tap, timer } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type EmployeeListEvents = | {type : 'initial'} |
                            {type : 'search'; value:string} |
                            {type : 'department'; value:string} |
                            {type : 'sort'; column:string; direction:'asc'|'desc'} |
                            {type : 'page'; pageNumber:number} |
                            {type : 'refresh'};

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink, ConfirmDialogComponent],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
  private employeeService = inject(EmployeeService);
  private toastService = inject(ToastService);
  private destroyDef = inject(DestroyRef);

  employees: Employee[] = [];
  loading: boolean = false;
  errorMessage: string = '';
  searchText: string='';
  departmentErrorMessage:string="";
  filteredEmployees:Employee[]=[];
  selectedDepartment:string="All Departments";
  departments:string[]=[];
  currentPage = 1;
  pageSize = 5;
  paginatedEmployees : Employee[] = [];
  totalRecordCount = 0;
  totalPages = 0;
  sortColumn:string="id";
  sortDirection:'asc'|'desc' = 'asc';
  title="Delete Employee";
  message="Are you sure you want to delete the Employee data ?";
  showConfirmationPopup:boolean=false;
  deleteEmployee:number|null=null;
  private searchSubject = new Subject<EmployeeListEvents>();

  loadDepartments(){
    this.employeeService.getDepartments().subscribe({
      next: (response)=>{
        if (response.success){
          this.departments = ["All Departments", ...response.data];
        }
      },
      error: (err)=>{
        this.departmentErrorMessage= 'Unable to load Departments.'
      }
    })
  }

  handleResponseData(response: ServiceResult<PaginationEmployee>)
  {
    this.loading = false;
    if (!response.success) {
      this.errorMessage = response.errorMessage || 'Unable to load employees.';
      return;
    }
    this.employees = response.data.employees;
    this.filteredEmployees = response.data.employees;
    this.paginatedEmployees = response.data.employees;
    this.totalPages = response.data.totalPages;
    this.totalRecordCount = response.data.totalRecordCount;
    this.currentPage = response.data.currentPageNumber;
    if (this.currentPage > this.totalPages){
      this.currentPage = Math.max(1, this.totalPages);
      this.searchSubject.next({type:'refresh'});
    }
  }

  ngOnInit():void{
    this.loading = true;
    this.loadDepartments();
    this.searchSubject.pipe(
      startWith({type:'initial'} as EmployeeListEvents),
      debounce((value) => value.type === 'search' ? timer(400) : timer(0)),
      tap(() => {
        this.loading = true,
        this.errorMessage = "";
      }),
      switchMap(() => 
        this.employeeService.getEmployees(
        this.currentPage, 
        this.pageSize, 
        this.searchText, 
        this.selectedDepartment, 
        this.sortColumn, 
        this.sortDirection).pipe(
          catchError((error) => {
            this.loading = false;
            this.errorMessage = 'Unable to load employees.';
            return of<ServiceResult<PaginationEmployee>>({
              success: false,
              errorMessage: 'Unable to load employees.',
              data: {
                employees:[],
                totalRecordCount:0,
                currentPageNumber:0,
                pageSize:0,
                totalPages:0
              },
              statusCode: 0,
            });
          })
        )
        ),
        takeUntilDestroyed(this.destroyDef),
    ).subscribe((response) => {
        this.handleResponseData(response);
      })
  }

  filterEmployee(e:Event){
    if (e.target instanceof HTMLInputElement && e.target.value !== this.searchText){
      this.currentPage = 1;
      this.searchText = e.target.value;
      this.searchSubject.next({type:'search', value: this.searchText.trim().toLowerCase()});
    }else if (e.target instanceof HTMLSelectElement && this.selectedDepartment !== e.target.value){
      this.currentPage = 1;
      this.selectedDepartment = (e.target instanceof HTMLSelectElement) ? e.target.value : this.selectedDepartment;
      this.searchSubject.next({type:'department', value: this.selectedDepartment.trim().toLowerCase()});
    }
  }

  previousPage(){
    if (this.currentPage > 1){
      this.currentPage -= 1;
      this.searchSubject.next({type:'page', pageNumber:this.currentPage});
    }
  }

  nextPage(){
    if (this.currentPage < this.totalPages){
      this.currentPage += 1;
      this.searchSubject.next({type:'page', pageNumber:this.currentPage});
    }
  }

  onDeleteEmployee(id : number){
    this.showConfirmationPopup = true;
    this.deleteEmployee = id;
  }

  onConfirmDelete(){
    if (this.deleteEmployee !== null){
      this.employeeService.deleteEmployee(this.deleteEmployee).subscribe({
        next: (data) => {
          this.searchSubject.next({type:'refresh'});
          this.toastService.show("Changes applied Successfully", 'success')
          this.deleteEmployee = null;
          this.showConfirmationPopup = false;
        },
        error:(err)=>{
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
    this.sortDirection = (this.sortDirection === 'asc' && this.sortColumn !== "" && this.sortColumn === col) ? 'desc' : 'asc';
    this.sortColumn = col;
    this.searchSubject.next({type:'sort', column:this.sortColumn, direction:this.sortDirection})
  }


}
