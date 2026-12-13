import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateEmployee, Employee } from '../../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7212/api/Employees';

  getEmployees() : Observable<Employee[]>{
    return this.http.get<Employee[]>(this.apiUrl);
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
}
