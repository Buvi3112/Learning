import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateEmployee, Employee, PaginationEmployee, ServiceResult } from '../../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7212/api/Employees';

  getEmployees(pageNumber:number=1, pageSize:number=5, searchText:string="", department:string="All Departments", sortColumn:string="id", sortDirection:string="asc") : Observable<ServiceResult<PaginationEmployee>>{
    let params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize)
      .set('searchText', searchText)
      .set('department', department)
      .set('sortColumn', sortColumn)
      .set('sortDirection', sortDirection)
    return this.http.get<ServiceResult<PaginationEmployee>>(this.apiUrl, {params});
  }
  
  addEmployee(employee:CreateEmployee) : Observable<Employee>{
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  getEmployeeById(id : number) : Observable<Employee>{
    return this.http.get<Employee>(this.apiUrl + "/" + id);
  }

  updateEmployee(employee : Employee) : Observable<Employee>{
    return this.http.put<Employee>(this.apiUrl + "/" + employee.id, employee);
  }

  deleteEmployee(id:number):Observable<boolean>{
    return this.http.delete<boolean>(this.apiUrl+"/"+id);
  }

  getDepartments():Observable<ServiceResult<string[]>>{
    return this.http.get<ServiceResult<string[]>>(this.apiUrl+"/departments");
  }

  getEmployeesForExport(searchText:string="", department:string="All Departments") : Observable<ServiceResult<Employee[]>>{
    let params = new HttpParams()
      .set('searchText', searchText)
      .set('department', department)
    return this.http.get<ServiceResult<Employee[]>>(this.apiUrl+"/Export", {params});
  }

  downloadExcel(searchText:string="", department:string="All Departments") : Observable<Blob>{
    let params = new HttpParams()
      .set('searchText', searchText)
      .set('department', department)
    return this.http.get(this.apiUrl+"/Export-Excel", {params, responseType:'blob'});
  }
}
