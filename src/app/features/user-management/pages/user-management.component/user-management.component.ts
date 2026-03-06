import {Component, inject} from '@angular/core';
import {UserService} from '../../services/user.service';
import {User} from '../../models/user.model';
import {MatDialog} from '@angular/material/dialog';
import {startWith, Subject, switchMap} from 'rxjs';
import {AddUserDialogComponent} from '../../dialogs/add-user-dialog.component/add-user-dialog.component';
import {MatButton} from '@angular/material/button';
import {UserDetailComponent} from '../../components/user-detail.component/user-detail.component';
import {MatDivider, MatList, MatListItem} from '@angular/material/list';
import {MatCard, MatCardContent} from '@angular/material/card';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-user-management.component',
  imports: [
    MatButton,
    UserDetailComponent,
    MatList,
    MatListItem,
    MatDivider,
    MatCard,
    MatCardContent,
    AsyncPipe
  ],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css',
})
export class UserManagementComponent {
  private readonly userService= inject(UserService);
  private readonly dialog = inject(MatDialog);
  private readonly refresh$ = new Subject<void>();

  users$ = this.refresh$.pipe(
    startWith(void 0),
    switchMap(()=>this.userService.getAll())
  )

  selectedUser: User | null = null;

  selectUser(user: User|null ){
    this.selectedUser = user;
  }

  openAddUserDialog(){
    const ref = this.dialog.open(AddUserDialogComponent, {
      width: '500px',
    })
    ref.afterClosed().subscribe((payload: User | undefined)=>{
      if(!payload) return

      this.userService.addUser(payload).subscribe({
        next: ()=> this.refresh$.next(),
      })
    })
  }

  deleteUser(user:User){
    if (!user.id) return
    this.userService.deleteUser(user.id).subscribe({
      next: ()=> this.refresh$.next(),
    })
  }

  updateUser(user:User){
    if (!user.id) return
    this.userService.updateUser(user.id, user).subscribe({
      next: ()=> this.refresh$.next(),
    })
  }
}
