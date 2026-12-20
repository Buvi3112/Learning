import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastService } from '../services/toast.service';
import { catchError, throwError } from 'rxjs';

export const errorTables : Record<number, string> = {
  400	:	"Invalid request. Please check your input.",
  401	:	'Please log in to continue.',
  403	:	"You don't have permission.",
  404	:	'Requested resource not found.',
  500	:	'Something went wrong on the server.',
  0	:	'Unable to connect to the server.'
}

export const errorsInterceptor: HttpInterceptorFn = (req, next) => {
  const toastService = inject(ToastService);

  return next(req).pipe(
    catchError((error:HttpErrorResponse) => {
      const errorMessage = errorTables[error.status] !== undefined ? errorTables[error.status] : 'An unexpected error occurred. Please try again.';
      console.log(error.status)
      console.log(error.message)
      console.log(errorMessage);
      toastService.show(errorMessage, "error");
      return throwError(() => error);

    })
  );
};
