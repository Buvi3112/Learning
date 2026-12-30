import { Component, inject } from '@angular/core';
import { UserData } from '../../auth/models/auth.model';
import { AuthService } from '../../auth/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectUser } from '../../store/auth/auth.selectors';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { AuthActions } from '../../store/auth/auth.actions';

@Component({
  selector: 'app-header',
  imports: [AsyncPipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private route = inject(Router);
  private store = inject(Store);
  errorMessage:string='';
  showUserMenu = false;

  userData$ = this.store.select(selectUser);

  onLogout(){
    this.store.dispatch(AuthActions.logout());
  }
}
