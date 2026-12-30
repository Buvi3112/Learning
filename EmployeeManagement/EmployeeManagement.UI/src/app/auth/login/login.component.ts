import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { LoginRequest } from '../models/auth.model';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthActions } from '../../store/auth/auth.actions';
import { selectUser } from '../../store/auth/auth.selectors';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private formBuilder = inject(FormBuilder).nonNullable;
  private route = inject(Router);
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private store = inject(Store);
  showPassword = false;

  loginForm = this.formBuilder.group({
    username : ['',[Validators.required]],
    password : ['', [Validators.required]]
  });

  onFormSubmit(){
    if (this.loginForm.valid){
      const formValue = this.loginForm.getRawValue();
      const loginRequest : LoginRequest = {
        userName : formValue.username,
        password : formValue.password
      }
      this.store.dispatch(
        AuthActions.login({loginRequest})
      )
      
      // this.authService.login(user).subscribe({
      //   next: (data)=>{
      //     this.toastService.show(data.message, 'success');
      //     this.route.navigate(['main/dashboard'])
      //   },
      //   error: (err)=>{
      //     this.toastService.show(err.error?.message ?? 'Login failed. Please try again', 'error');
      //   }
      // }
      //)
    }
    else{
      this.loginForm.markAllAsTouched();
    }
  }

  checkFormValid(param:string, validateParam:string){
    const formParam = this.loginForm.get(param);
    if (!formParam){
      return false;
    }
    return (formParam?.touched && formParam.hasError(validateParam));
  }
}
