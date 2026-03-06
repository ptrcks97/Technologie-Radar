import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';
import {HttpClient, provideHttpClient} from '@angular/common/http';
import {User} from '../models/user.model';
import {of} from 'rxjs';

describe('UserService', () => {
  let service: UserService;

  const getSpy = vi.fn()
  const postSpy = vi.fn()
  const putSpy = vi.fn()
  const deleteSpy = vi.fn()


  beforeEach(() => {
    getSpy.mockReset()
    postSpy.mockReset()
    putSpy.mockReset()
    deleteSpy.mockReset()

    TestBed.configureTestingModule({
      providers: [
        UserService,
        {
          provide: HttpClient,
          useValue: {
            get: getSpy,
            post: postSpy,
            put: putSpy,
            delete: deleteSpy,
          }
        }
      ]
    });
    service = TestBed.inject(UserService);
  });

  it('should return users from API (getAll)', async () => {
    const expectedResponse: User[] = [
    {email: 'test@test.ch'} as User,
    {email: 'test2@test.ch'}as User,
    ]
    getSpy.mockReturnValue(of(expectedResponse));
    service.getAll().subscribe(result=>{
      expect(result).toEqual(expectedResponse);
    })
  })


  it('should add user', async () => {
    const payload:User = {email: 'newUser@test.ch'} as User
    const expectedResponse: User = payload
    postSpy.mockReturnValue(of(expectedResponse));
    service.addUser(payload).subscribe(result=>{
      expect(result).toEqual(expectedResponse);
    })
  })


  it('should update user', async () => {
    const id: string = '12345'
    const payload:User = {
      email:'update@test.ch'
    } as User
    const expectedResponse: User = payload

    putSpy.mockReturnValue(of(expectedResponse));
    service.updateUser(id,payload).subscribe(result=>{
      expect(result).toEqual(expectedResponse);
    })
  })

  it('should delete the user', async () => {
    const id = '12345'
    deleteSpy.mockReturnValue(of(id));
    service.deleteUser(id).subscribe(result=>{
      expect(result).toBe(id)
    })
  })

});

