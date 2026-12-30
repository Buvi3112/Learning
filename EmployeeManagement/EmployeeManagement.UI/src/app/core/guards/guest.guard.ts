import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { catchError, combineLatest, filter, map, of, take } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectIsAuthenticated, selectLoading } from '../../store/auth/auth.selectors';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const store = inject(Store);

  // return authService.getCurrentUser().pipe(
  //   map(() => router.createUrlTree(['/main/dashboard'])),
  //   catchError((err) => {
  //     return err.status === 401 ? of(true) : of(false);
  //   })
  // )

  return combineLatest([store.select(selectIsAuthenticated), store.select(selectLoading)]).pipe(
      filter(([auth, load]) => load == false),
      take(1),
      map(([auth, load]) => {
        return !auth ? true : router.createUrlTree(['/main/dashboard'])
      })
    )
};
