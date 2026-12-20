import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { ToastNotificationComponent } from './shared/toast-notification/toast-notification.component';
import { NotificationType, ToastService } from './core/services/toast.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, ToastNotificationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy{
  title = 'EmployeeManagement.UI';
  toastService = inject(ToastService);
  toastSub?:Subscription;
  showToastNotification=false;
  message="";
  notificationType:NotificationType='success';

  ngOnInit(): void {
    this.toastSub = this.toastService.toast$
    .subscribe((currentToast) => {
      if (currentToast !== null){
        this.showToastNotification = true;
        this.message = currentToast.message;
        this.notificationType = currentToast.notificationType;
      }
      else{
        this.showToastNotification=false;
      }
    })
  }

  ngOnDestroy(): void {
    this.toastSub?.unsubscribe();
  }

  onClose(){
    this.toastService.close();
  }
}
