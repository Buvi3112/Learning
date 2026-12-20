import { Component, inject, input, Input, OnDestroy, OnInit, output } from '@angular/core';
import { NotificationType, ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast-notification',
  imports: [],
  templateUrl: './toast-notification.component.html',
  styleUrl: './toast-notification.component.css',
})
export class ToastNotificationComponent{
  message = input.required<string>();
  notificationType = input.required<NotificationType>();
  close = output<void>();

  onClose(){
    this.close.emit();
  }
}
