import { HttpHeaderResponse, HttpHeaders, HttpInterceptorFn } from '@angular/common/http';

export const loggerInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('[INTERCEPTOR] REQUEST : ', req);
  // const cloneReq = req.clone({
  //   headers: new HttpHeaders().set("Authorization", "BEARER TOKEN")
  // })
  // return next(cloneReq);
  return next(req);

};
