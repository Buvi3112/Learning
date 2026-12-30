import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastNotificationComponent } from './shared/toast-notification/toast-notification.component';
import { NotificationType, ToastService } from './core/services/toast.service';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { AuthActions } from './store/auth/auth.actions';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastNotificationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy{
  title = 'EmployeeManagement.UI';
  private toastService = inject(ToastService);
  private store = inject(Store);
  toastSub?:Subscription;
  showToastNotification=false;
  message="";
  notificationType:NotificationType='success';

  ngOnInit(): void {
    this.store.dispatch(
      AuthActions.loadUser()
    )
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
