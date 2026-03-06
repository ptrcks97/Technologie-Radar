import {AuthService} from './auth-service';
import {TestBed} from '@angular/core/testing';
import {AuthUser, LoginResponse} from '../models/auth.interface';
import {UserRole} from '../../user-management/models/user-role';
import {of} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';

describe('AuthService', () => {
  let service: AuthService;
  const postSpy = vi.fn()
  const navigateSpy = vi.fn()
  const store: Record<string, string> = {}

  beforeEach(() =>{
    postSpy.mockReset()
    navigateSpy.mockReset()
    vi.stubGlobal('localStorage', {
      setItem: vi.fn((key: string, value: string) => {store[key] = value}),
      getItem: vi.fn((key: string) => store[key] ?? null ),
      removeItem: vi.fn(() =>{
        for (const k of Object.keys(store)) delete store [k]
      })
    })

    TestBed.configureTestingModule({
      providers: [
        AuthService,
        {
          provide: HttpClient,
          useValue: {post: postSpy}
        },
        {
          provide: Router,
          useValue: {navigateByUrl: navigateSpy}
        }
      ]
    })

  service = TestBed.inject(AuthService)
})

it('login() should store token', () => {
  const user: AuthUser = {
    id: '1',
    username: 'test',
    email: 'test@test.ch',
    password: '12345',
    role: UserRole.CTO
  } as AuthUser;
  const expected: LoginResponse = {
    token: 'token123',
    user
  } as LoginResponse;

  postSpy.mockReturnValue(of(expected))

  service.login('test@test.ch','12345' ).subscribe(response => {
    expect(response).toEqual(expected);
  });

  expect(postSpy).toHaveBeenCalledTimes(1)
  expect(localStorage.getItem('techradar.token')).toBe('token123');
  expect(localStorage.getItem('techradar.user')).toBe(JSON.stringify(user));
})

  it('logout() should clear session', () => {
    localStorage.setItem('techradar.token', 'token123');
    localStorage.setItem('techradar.user', JSON.stringify({id: '1', username: 'test', password: '12345', role: UserRole.CTO}));
    service.logout();
    expect(localStorage.getItem('techradar.token')).toBeNull
    expect(localStorage.getItem('techradar.user')).toBeNull
  })

  it('should hasRole() return false when user is not logged in', () => {
    expect(service.hasRole('CTO')).toBe(false)
  })
})
