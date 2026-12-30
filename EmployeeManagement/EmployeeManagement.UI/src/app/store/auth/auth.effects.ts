import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../auth/services/auth.service';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { AuthActions } from './auth.actions';
import { Router } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private route = inject(Router);
  private toastService = inject(ToastService);

  loadUser$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.loadUser),
      switchMap(() => {
        return this.authService.getCurrentUser().pipe(
          map((user) => AuthActions.loadUserSuccess({user})),
          catchError(() => of(AuthActions.loadUserFailure()))
        )
      })
    )
  });

  login$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.login),
      switchMap((action) => {
        return this.authService.login(action.loginRequest).pipe(
          switchMap(() => {
            return this.authService.getCurrentUser().pipe(
              map((user) => AuthActions.loginSuccess({user}))
            )
          }),
          catchError((error) => of(AuthActions.loginFailure({message : error.error?.message ?? 'Login failed. Please try again'})))
        )
      })
    )
  })
    
  loginSuccess$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(() => {
        this.toastService.show("Login Successful", 'success');
        this.route.navigate(['/main/dashboard']);
      })
    )
  },{dispatch:false})

  loginFailure$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.loginFailure),
      tap((action) => {
        this.toastService.show(action.message, 'error')
      })
    )
  }, {dispatch:false})

  logout$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.logout),
      switchMap(() => {
        return this.authService.logout().pipe(
          map(() => AuthActions.logoutSuccess()),
          catchError((error) => of(AuthActions.logoutFailure({message : error.error?.message ?? 'Logout failed. Please try again'})))
        )
      })
    )
  })

  logoutSuccess$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.logoutSuccess),
      tap(() => {
        this.toastService.show("Logout Successful", 'success');
        this.route.navigate(['/login']);
      })
    )
  },{dispatch:false})

  logoutFailure$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.logoutFailure),
      tap((action) => {
        this.toastService.show(action.message, 'error')
      })
    )
  }, {dispatch:false})
}
