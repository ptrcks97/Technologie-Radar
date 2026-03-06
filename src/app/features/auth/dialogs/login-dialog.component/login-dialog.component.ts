import { Component } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle} from '@angular/material/dialog';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {AuthService} from '../../services/auth-service';

@Component({
  selector: 'app-login-dialog.component',
  imports: [
    MatDialogTitle,
    MatDialogContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatDialogActions,
    MatButton
  ],
  templateUrl: './login-dialog.component.html',
})
export class LoginDialogComponent {
  error: string | null = null;
  form = new FormGroup({
    email: new FormControl('',{
      nonNullable: true,
      validators: [Validators.required],
    }),
    password: new FormControl('',{
      nonNullable: true,
      validators: [Validators.required],
    })
  })

  constructor(private readonly dialogRef: MatDialogRef<LoginDialogComponent>, private readonly auth: AuthService) {}
  submit(){
    if(this.form.invalid) return

    const {email, password} = this.form.getRawValue();
    this.auth.login(email, password)?.subscribe({
      next: () =>{
        this.dialogRef.close(true);
      },
      error: () => {
        this.error = 'Invalid email or password';
      }
    })
  }
  cancel(){
    this.dialogRef.close()
  }
}
