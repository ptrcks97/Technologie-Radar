import { Injectable } from '@angular/core';
import {HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {catchError, Observable, throwError} from 'rxjs';
import {AuthService} from '../services/auth-service';

@Injectable({
  providedIn: 'root',
})
export class AuthInterceptor implements HttpInterceptor {
  constructor(private readonly auth: AuthService) {}
  intercept(req: HttpRequest<any>, next:HttpHandler): Observable<HttpEvent<any>>{
    const token = this.auth.token

    const authReq = token ? req.clone({setHeaders:{Authorization: `Bearer ${token}`}}) : req;
    return next.handle(authReq).pipe(
      catchError((err) => {
        if (err instanceof HttpErrorResponse && err.status === 401){
          this.auth.logout()
        }
        return throwError(()=>err);
      })
    )
  }
}
