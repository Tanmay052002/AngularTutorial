import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, count, delay, of, retry, tap, throwError, timeInterval, timer } from 'rxjs';

export const responseInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    tap(value => console.log('[INTERCEPTOR Response] :', value)),
    retry({
      count: 5,
      delay: (error: HttpErrorResponse, retryCount: number) => {
        if (error.status === 0 || error.status >= 500) {
          const backOffMs = Math.pow(2, retryCount - 1) * 1000;
          return timer(backOffMs);
        }
        console.log("[ERROR TYPE]", error);
        return throwError(() => of(error));
      }
    }),
    catchError(err => {
      console.error("ERROR CAUGHT - ", err);
      return throwError(() => of(err));
    })
  );

};
