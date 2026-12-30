import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { EmployeeListComponent } from './features/employees/employee-list/employee-list.component';
import { EmployeeFormComponent } from './features/employees/employee-form/employee-form.component';
import { LoginComponent } from './auth/login/login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
    {
        path: '',
        component: AuthLayoutComponent,
        canActivate:[guestGuard],
        children: [
            { 
                path: 'login',
                component: LoginComponent
            },
            {
                path:'',
                component:LoginComponent
            }
        ]
    },
    {
        path: 'main',
        component: MainLayoutComponent,
        canActivate:[authGuard],
        children: [
            {
                path: 'dashboard',
                component: DashboardComponent
            },
            {
                path: 'employees',
                component: EmployeeListComponent
            },
            {
                path: 'add-employee',
                component: EmployeeFormComponent
            },
            {
                path: 'edit-employee/:id',
                component: EmployeeFormComponent
            },
            {
                path: 'view-employee/:id',
                component: EmployeeFormComponent
            },
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: '',
        redirectTo: 'main/dashboard',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'main/dashboard'
    }
];
