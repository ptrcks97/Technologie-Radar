import {Component, inject, signal} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {AsyncPipe} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {AuthService} from './features/auth/services/auth-service';
import {LoginDialogComponent} from './features/auth/dialogs/login-dialog.component/login-dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {MatToolbar} from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AsyncPipe, MatButton, RouterLink, MatToolbar],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('technologieradar');
  protected readonly auth = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  openLogin(){
    this.dialog.open(LoginDialogComponent,{
      width: "500px"
    })
  }

  logout(){
    this.auth.logout("/welcome")
  }
}
