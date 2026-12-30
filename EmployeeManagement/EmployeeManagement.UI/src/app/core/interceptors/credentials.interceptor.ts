import { HttpInterceptorFn } from '@angular/common/http';

export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {

  const cloneReq = req.clone({
    withCredentials:true
  })
  return next(cloneReq);
};
