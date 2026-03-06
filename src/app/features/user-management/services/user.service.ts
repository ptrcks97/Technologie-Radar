import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {User} from '../models/user.model';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly url = '/api/users';
  constructor(private readonly http: HttpClient) {}

  addUser(user: User):Observable<User> {
    return this.http.post<User>(`${this.url}`, user)
  }
  getAll():Observable<User[]>{
    return this.http.get<User[]>(this.url)
  }
  updateUser(id:string, user:User) :Observable<User>{
      return this.http.put<User>(`${this.url}/${encodeURIComponent(id)}`,user)
    }
  deleteUser(id: string):Observable<void> {
    return this.http.delete<void>(`${this.url}/${encodeURIComponent(id)}`)
  }
}
