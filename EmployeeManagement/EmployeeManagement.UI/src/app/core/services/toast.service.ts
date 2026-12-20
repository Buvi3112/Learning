import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface ToastNotification {
  message : string,
  notificationType : NotificationType
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private toastSubject$ = new BehaviorSubject<ToastNotification | null>(null);
  toast$ = this.toastSubject$.asObservable();
  private timerId?: ReturnType<typeof setTimeout>;

  show(
    message:string,
    notificationType:NotificationType = 'success',
    duration = 4000
  ){
    this.clearTimer();
    this.toastSubject$.next({message, notificationType});

    this.timerId = setTimeout(() =>{
      this.close();
    }, duration)
  }

  close(){
    this.clearTimer();
    this.toastSubject$.next(null);
  }

  private clearTimer(){
    if (this.timerId !== undefined){
      clearTimeout(this.timerId);
      this.timerId = undefined;
    }
  }
}
