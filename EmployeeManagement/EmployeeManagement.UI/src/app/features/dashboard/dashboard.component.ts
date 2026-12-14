import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee } from '../../models/employee.model';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private employeeService = inject(EmployeeService);
  employees = signal<Employee[]>([]);

  totalEmployees = computed(() => this.employees().length);
  totalDepartments = computed(() =>
    new Set(this.employees().map((emp) => {return emp.department})).size
  );
  averageSalary = computed(() => {
    const totalSalary = this.employees().reduce((acc, currentValue) => {
      return acc + currentValue.basicSalary;
    }, 0);
    return this.employees().length > 0 ? totalSalary / this.employees().length : 0;
  });
  averageExperience = computed(() => {
    const totalExperience = this.employees().reduce((acc, currentValue) => {
      return acc + currentValue.experience;
    }, 0);
    return this.employees().length > 0 ? totalExperience / this.employees().length : 0;
  })
  
  departmentStatistics = computed(() => {
    const deptartments = this.employees().reduce<Record<string,number>>((acc, currentValue) => {
      const dept = currentValue.department;
      return {
        ...acc,
        [dept]: (acc[dept] || 0) + 1
      };
    },{})
    return Object.entries(deptartments).map(([dept, count]) => {
      return {"department": dept, "count":count}
    });
  })

  ngOnInit(): void {
    this.employeeService.getEmployees().subscribe({
      next: (emp) => {
        this.employees.set(emp);
      },
      error: (err) =>{
        console.log(err);
      }
    })
  }

}
