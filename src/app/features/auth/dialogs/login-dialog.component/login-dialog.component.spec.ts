import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginDialogComponent } from './login-dialog.component';
import {MatDialogRef} from '@angular/material/dialog';
import {AuthService} from '../../services/auth-service';
import {Observable, of, throwError} from 'rxjs';
import {HttpErrorResponse} from '@angular/common/http';

describe('LoginDialogComponent', () => {
  it('should create', async() =>{
    const{component} = await setup()
    expect(component).toBeTruthy()
  })

  it('cancel(): should close dialog (without value)', async() =>{
    const {component, closeSpy} = await setup()
    component.cancel()
    expect(closeSpy).toHaveBeenCalledTimes(1)
    expect(closeSpy).toHaveBeenCalledWith()
  })

  it('submit(): should not call auth.login when form is invalid', async() =>{
    const{component, loginSpy, closeSpy} = await setup()
    expect(component.form.invalid).toBe(true)
    component.submit()
    expect(loginSpy).not.toHaveBeenCalled()
    expect(closeSpy).not.toHaveBeenCalled()
  })

  it('submit(): should call auth.login with email+password and close dialog', async() =>{
    const{component, loginSpy, closeSpy} = await setup({
      login$: of(void 0)
    })

    component.form.setValue({
      email: "test@test.ch",
      password: "123456"
    })

    component.submit()

    expect(loginSpy).toHaveBeenCalledTimes(1)
    expect(loginSpy).toHaveBeenCalledWith('test@test.ch', '123456')
    expect(closeSpy).toHaveBeenCalled()
    expect(component.error).toBeNull()
  })

  it('submit(): should show errormessage when auth.login errors', async() =>{
    const{component, loginSpy, closeSpy} = await setup({
      login$: throwError(()=>new HttpErrorResponse({status: 400, statusText: 'Unauthorized'})),
    })

    component.form.setValue({
      email: "test@test.ch",
      password: "wrong"
    })

    component.submit()

    expect(loginSpy).toHaveBeenCalledTimes(1)
    expect(closeSpy).not.toHaveBeenCalled()
    expect(component.error).toBe("Invalid email or password")
  })
});


const defaultProps: Props = {
  login$: of(void 0)
}

async function setup(props: Partial<Props> = defaultProps) {
  const mergedProps: Props = {...defaultProps, ...props};
  const closeSpy = vi.fn()
  const loginSpy = vi.fn()

  await TestBed.configureTestingModule({
    imports: [LoginDialogComponent],
    providers: [
      {
        provide: MatDialogRef,
        useValue: {
          close: closeSpy,
        },
      },
      {
        provide: AuthService,
        useValue: {
          login: loginSpy.mockImplementation((_email: string, password: string) => mergedProps.login$)
        },
      },
    ],
  }).compileComponents()

  const fixture = TestBed.createComponent(LoginDialogComponent)
  const component = fixture.componentInstance
  fixture.detectChanges()

  return{
    fixture,
    component,
    closeSpy,
    loginSpy,
  }
}

interface Props{
  login$: Observable<unknown>|undefined
}
