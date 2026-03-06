import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserManagementComponent } from './user-management.component';
import {firstValueFrom, Observable, of} from 'rxjs';
import {User} from '../../models/user.model';
import {MatDialog} from '@angular/material/dialog';
import {UserService} from '../../services/user.service';

describe('UserManagementComponent', () => {
  it('should create', async() => {
    const {component} = await setup()
    expect(component).toBeTruthy()
  })
  it('users$: should call userService.getAll'), async() => {
    const{component, getAllSpy} = await setup({
      users$: of([])
    })

    await firstValueFrom(component.users$)
    expect(getAllSpy).toHaveBeenCalledTimes(1)
  }

  it('selectUser(): should set selectedUser', async() => {
    const{component} = await setup()
    const user = {id:1, username:'test'} as unknown as User
    component.selectUser(user)
    expect(component.selectedUser).toBe(user)
    component.selectUser(null)
    expect(component.selectedUser).toBeNull()
  })

  it('openAddUserDialog(): should open AddUserDialogComponent', async() => {
    const {component, dialogOpenSpy} = await setup({
      afterClosed$: of(undefined)
    })

    component.openAddUserDialog()
    expect(dialogOpenSpy).toHaveBeenCalledTimes(1)
  })

  it('openAddUserDialog(): should not call addUser whend dialog returns undefined', async() => {
    const{component, addUserSpy} = await setup({
      afterClosed$: of(undefined)
    })

    component.openAddUserDialog()
    expect(addUserSpy).not.toHaveBeenCalled()
  })

  it('openAddUserDialog(): should call addUser when dialog returns payload'), async() => {
    const payload = {username:'test', email:'test@test.ch'} as unknown as User
    const{component, addUserSpy, getAllSpy} = await setup({
      afterClosed$: of(payload),
      addUser$: of(void 0),
      users$: of([])
    })
    await firstValueFrom(component.users$)
    expect(getAllSpy).toHaveBeenCalledTimes(1)

    component.openAddUserDialog()
    expect(addUserSpy).toHaveBeenCalledTimes(1)

    await firstValueFrom(component.users$)
    expect(getAllSpy).toHaveBeenCalledTimes(2)
  }

  it('deleteUser(): should not be call deleteUser when id is missing'), async() => {
    const{component, deleteUserSpy} = await setup()
    component.deleteUser({username: 'test'}as unknown as User)

    expect(deleteUserSpy).not.toHaveBeenCalled()
  }

  it('deleteUser(): should call deleteUser'), async() => {
    const{component, deleteUserSpy, getAllSpy} = await setup({
      deleteUser$: of(void 0),
      users$: of([])
    })

    await firstValueFrom(component.users$)
    expect(getAllSpy).toHaveBeenCalledTimes(1)

    component.deleteUser({id:'7'} as unknown as User)
    expect(deleteUserSpy).toHaveBeenCalledTimes(1)

    await firstValueFrom(component.users$)
    expect(getAllSpy).toHaveBeenCalledTimes(2)
  }

  it('updateUser(): should not be call updateUser when id is missing'), async() => {
    const{component, updateUserSpy} = await setup()
    component.deleteUser({username: 'test'}as unknown as User)

    expect(updateUserSpy).not.toHaveBeenCalled()
  }

  it('updateUser(): should call updateUser'), async() => {
    const{component, updateUserSpy, getAllSpy} = await setup({
      updateUser$: of(void 0),
      users$: of([])
    })

    await firstValueFrom(component.users$)
    expect(getAllSpy).toHaveBeenCalledTimes(1)

    component.updateUser({id:'7'} as unknown as User)
    expect(updateUserSpy).toHaveBeenCalledTimes(1)

    await firstValueFrom(component.users$)
    expect(getAllSpy).toHaveBeenCalledTimes(2)
  }
});

const defaultProps: Props = {
  users$: of([]),
  afterClosed$: of(undefined),
  addUser$: of(void 0),
  deleteUser$: of(void 0),
  updateUser$: of(void 0),
}

async function setup(props:Partial<Props> = defaultProps) {
  const mergedProps: Props = {...defaultProps, ...props};
  const getAllSpy = vi.fn().mockReturnValue(mergedProps.users$);
  const addUserSpy = vi.fn().mockReturnValue(mergedProps.addUser$);
  const deleteUserSpy = vi.fn().mockReturnValue(mergedProps.deleteUser$);
  const updateUserSpy = vi.fn().mockReturnValue(mergedProps.updateUser$);
  const dialogOpenSpy = vi.fn().mockReturnValue({
    afterClosed: () => mergedProps.afterClosed$,
  });

  await TestBed.configureTestingModule({
    imports: [UserManagementComponent],
    providers: [
      {
        provide: UserService,
        useValue: {
          getAll: getAllSpy,
          addUser: addUserSpy,
          deleteUser: deleteUserSpy,
          updateUser: updateUserSpy,
        }
      },
      {
        provide: MatDialog,
        useValue: {
          open: dialogOpenSpy,
        }
      }
    ]
  }).compileComponents();

  const fixture = TestBed.createComponent(UserManagementComponent);
  const component = fixture.componentInstance;
  fixture.detectChanges();

  return{
    fixture,
    component,
    getAllSpy,
    addUserSpy,
    deleteUserSpy,
    updateUserSpy,
    dialogOpenSpy,
  }
}


interface Props {
  users$: Observable<User[]>;
  afterClosed$: Observable<User | undefined>;
  addUser$: Observable<unknown>;
  deleteUser$: Observable<unknown>;
  updateUser$: Observable<unknown>;
}
