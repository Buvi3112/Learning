import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee } from '../../models/employee.model';
import { DecimalPipe } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartData, ChartOptions, Plugin, plugins, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe, BaseChartDirective],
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

  doughnutChartData = computed<ChartData<'doughnut'>>(() => {
      return {
        labels: this.departmentStatistics().map((m) => m.department),
        datasets: [{
          label:'Employees',
          data:this.departmentStatistics().map((m) => m.count)
        }]
      }
    });

  doughnutChartOptions : ChartOptions<'doughnut'> = {
    responsive:true,
    maintainAspectRatio:false,
    plugins:{
      legend:{
        position:'bottom'
      }
    },
    cutout:'65%'
  }

  doughnutCenterPlugin : Plugin<'doughnut'> = {
    id:'doughnutCenterPlugin',
    afterDraw:(chart) => {
      const ctx = chart.ctx;
      const chartArea = chart.chartArea;
      const left = chartArea.left;
      const right = chartArea.right;
      const top = chartArea.top;
      const bottom = chartArea.bottom;
      const centerX = (left + right) / 2;
      const centerY = (top + bottom) / 2;
      ctx.save();

      ctx.font = 'bold 28px Arial';
      ctx.fillStyle = '#333';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillText(
        this.totalEmployees().toString(),
        centerX,
        centerY - 12
      );
      ctx.font = '14px Arial';
      ctx.fillStyle = '#777';

      ctx.fillText(
        'Total Employees',
        centerX,
        centerY + 18
      );

      ctx.restore();
    }
  }

  ngOnInit(): void {
    this.employeeService.getEmployees().subscribe({
      next: (response) => {
        this.employees.set(response.data.employees);
      },
      error: (err) =>{
        console.log(err);
      }
    })
  }

}
