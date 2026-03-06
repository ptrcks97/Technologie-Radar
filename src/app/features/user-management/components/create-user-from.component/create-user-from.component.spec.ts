import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateUserFromComponent } from './create-user-from.component';

describe('CreateUserFromComponent', () => {
  let component: CreateUserFromComponent;
  let fixture: ComponentFixture<CreateUserFromComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateUserFromComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateUserFromComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should be invalid initially', async () => {
    expect(component.userForm.invalid).toBeTruthy()
  })
  it('should require username'), () =>{
    const username = component.userForm.get('username');
    expect(username).toBeTruthy()
    username!.setValue('');
    expect(username!.hasError('required')).toBeTruthy()
  }
});
