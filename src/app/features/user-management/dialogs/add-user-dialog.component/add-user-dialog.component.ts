import { Component } from '@angular/core';
import {MatDialogContent, MatDialogRef, MatDialogTitle} from '@angular/material/dialog';
import {CreateUserFromComponent} from '../../components/create-user-from.component/create-user-from.component';
import {User} from '../../models/user.model';

@Component({
  selector: 'app-add-user-dialog',
  imports: [
    CreateUserFromComponent,
    MatDialogContent,
    MatDialogTitle
  ],
  templateUrl: './add-user-dialog.component.html',
})
export class AddUserDialogComponent {
  constructor(private readonly dialogRef: MatDialogRef<AddUserDialogComponent>) {}

  close(payload: User){
    this.dialogRef.close(payload);
  }
}
