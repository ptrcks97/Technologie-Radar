import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserDetailComponent } from './user-detail.component';
import {inputBinding, signal, WritableSignal} from '@angular/core';
import {User} from '../../models/user.model';
import {UserRole} from '../../models/user-role';
import {beforeEach} from 'vitest';

describe('UserDetailComponent', () => {
  let component: UserDetailComponent;
  let fixture: ComponentFixture<UserDetailComponent>;

  const userInput: WritableSignal<User> = signal({
    id: '12345',
    username: 'test',
    role: UserRole.CTO,
    email: 'test@test.ch'
  } as User)

  const expandedInput: WritableSignal<boolean> = signal(false)

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetailComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserDetailComponent, {
      bindings: [
        inputBinding('user', userInput),
        inputBinding('expanded', expandedInput),
      ],
    })
    component = fixture.componentInstance;
    fixture.detectChanges();
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('should render username', () => {
    const titleElement : HTMLElement = fixture.nativeElement.querySelector('mat-card-title');
    expect(titleElement.textContent?.trim()).toBe('test');
  })

  it('should not render information when not expanded', () => {
    expect(fixture.nativeElement.querySelector('mat-card-content')).toBeNull()
  })

  it('should render information when expanded', () => {
    expandedInput.set(true);
    fixture.detectChanges();
    const content: HTMLElement = fixture.nativeElement.querySelector('mat-card-content');
    expect(content).toBeTruthy()


    const text = content.textContent
    expect(text).toContain('Role')
    expect(text).toContain('CTO')
    expect(text).toContain('Email')
    expect(text).toContain('test@test.ch')
  })
})
