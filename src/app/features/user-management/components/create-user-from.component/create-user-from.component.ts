import {Component, inject, output} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {User} from '../../models/user.model';
import {UserRole} from '../../models/user-role';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatCard} from '@angular/material/card';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-create-user-from',
  imports: [
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatCard,
    ReactiveFormsModule,
    MatInput,
    MatButton
  ],
  templateUrl: './create-user-from.component.html',
})
export class CreateUserFromComponent {
  private readonly formBuilder = inject(FormBuilder);
  onFormSubmit = output<User>();
  roles = Object.values(UserRole)
  userForm = this.formBuilder.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    role: ['', Validators.required],
    password: ['', Validators.required],
  })
  submitForm(){
    if(this.userForm.valid){
      this.onFormSubmit.emit(this.userForm.value as User);
    }
  }
}
