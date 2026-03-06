import {inject, Injectable} from '@angular/core';
import {BehaviorSubject, map, Observable, tap, throwError} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {AuthUser, LoginResponse} from '../models/auth.interface';
const TOKEN_KEY = 'techradar.token';
const USER_KEY = 'techradar.user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly _user$ = new BehaviorSubject<AuthUser | null>(this.readUser());
  readonly user$ = this._user$.asObservable();
  readonly isLoggedIn$= this.user$.pipe(map(u=>u !== null));

  login(email: string, password: string):Observable<LoginResponse> {
    const e = email.trim();
    if(!e || !password) {
      return throwError(()=> new Error('E-Mail und Passwort sind erforderlich'))
    }

    return this.http.post<LoginResponse>('/api/auth/login', {email: e, password}).pipe(
      tap((res) => {
        this.setSession(res.token, res.user)
        this.router.navigateByUrl('/tech-radar');
      })
    )
  }

  logout(navigateTo: string='/welcome') {
    this.clearSession()
    this.router.navigateByUrl(navigateTo);
  }

  isLoggedIn():boolean{
    const token = this.token
    if(!token) return false;
    const payload = this.decodeJwtPayload(token)
    if(!payload) return false;
    if(typeof payload.exp === 'number' && Date.now() >= payload.exp * 1000) {
      this.clearSession()
      return false;
    }
    return this._user$.value !== null
  }

  get token():string|null{
    return localStorage.getItem(TOKEN_KEY)
  }

  get currentUser():AuthUser|null{
    return this._user$.value;
  }

  hasRole(role:string):boolean{
    if(!this.isLoggedIn()) return false;
    return this.currentUser?.role === role;
  }
  hasAnyRole(roles: readonly string[]):boolean{
    if(!this.isLoggedIn()) return false;
    const r = this.currentUser?.role;
    return !!r && roles.includes(r);
  }

  private setSession(token: string, user: AuthUser){
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this._user$.next(user);
  }

  private clearSession(){
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this._user$.next(null);
  }

  private readUser(): AuthUser | null{
    const raw = localStorage.getItem(USER_KEY);
    if(!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    }catch{
      localStorage.removeItem(USER_KEY);
      return null;
    }
  }

  private decodeJwtPayload(token: string): { exp?:number } | null{
    try {
      const payloadPart = token.split('.')[1];
      if (!payloadPart) return null;

      const base64 = payloadPart.replaceAll('-', '+').replaceAll('_', '/');
      const padded = base64.padEnd(base64.length + (4 - (base64.length % 4)) % 4, '=');

      return JSON.parse(atob(padded));
    }catch{
      return null;
    }
  }
}
