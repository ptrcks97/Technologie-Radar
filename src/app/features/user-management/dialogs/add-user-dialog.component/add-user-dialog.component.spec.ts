import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUserDialogComponent } from './add-user-dialog.component';
import {async} from 'rxjs';
import {UserService} from '../../services/user.service';
import {MatDialogRef} from '@angular/material/dialog';
import {User} from '../../models/user.model';
import {UserRole} from '../../models/user-role';

describe('AddUserDialogComponent', () => {
  it('should create', async() => {
    const {component, closeSpy} = await setup()
    const payload: User = {
      username: 'test',
      email: 'test@test.ch',
      role: UserRole.CTO,
      password: '123456'
    }

    component.close(payload)
    expect(closeSpy).toHaveBeenCalledTimes(1)
    expect(closeSpy).toHaveBeenCalledWith(payload)
  })
});

async function setup(){
  const closeSpy = vi.fn()
  await TestBed.configureTestingModule({
    imports: [AddUserDialogComponent],
    providers: [
      {
        provide: MatDialogRef,
        useValue: {
          close: closeSpy,
        }
      }
    ]
  }).compileComponents();

  const fixture = TestBed.createComponent(AddUserDialogComponent);
  const component = fixture.componentInstance;
  fixture.detectChanges();

  return {
    fixture,
    component,
    closeSpy
  }
}
