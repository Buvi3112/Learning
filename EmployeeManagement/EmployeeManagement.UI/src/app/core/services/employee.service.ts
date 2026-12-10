import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7212/api/Employees';

  getEmployees() : Observable<Employee[]>{
    return this.http.get<Employee[]>(this.apiUrl);
  }
  
}
