import { Component, inject, OnInit } from '@angular/core';
import { UserData } from '../../auth/models/auth.model';
import { AuthService } from '../../auth/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private route = inject(Router);
  errorMessage:string='';
  userData : UserData | null = null;
  showUserMenu = false;

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe({
      next:(data)=>{
        this.userData = data;
      },
      error:(err)=>{

      }
    })
  }

  onLogout(){
    this.authService.logout().subscribe({
      next:(data)=>{
        this.showUserMenu = false;
        this.toastService.show(data.message, "success");
        this.route.navigate(['/login']);
      },
      error:(err)=>{
        this.toastService.show(err.error?.message ?? 'Logout failed. Please try again', 'error')
      }
    })
  }
}
