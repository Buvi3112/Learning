import { HttpInterceptorFn } from '@angular/common/http';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(req);
  console.log(next);
  console.log(req.method);
  console.log(req.url)
  return next(req);
};
