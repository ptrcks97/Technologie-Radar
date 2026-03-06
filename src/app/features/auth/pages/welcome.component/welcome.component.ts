import { Component } from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MatCard} from '@angular/material/card';
import {LoginDialogComponent} from '../../dialogs/login-dialog.component/login-dialog.component';
import {MatDialog} from '@angular/material/dialog';

@Component({
  selector: 'app-welcome.component',
  imports: [
    MatButton,
    MatCard
  ],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent {
  constructor(private readonly dialog: MatDialog) { }
  onLogin(): void {
    this.dialog.open(LoginDialogComponent, {
      width: '500px',
      disableClose: true,
    })
  }
}
