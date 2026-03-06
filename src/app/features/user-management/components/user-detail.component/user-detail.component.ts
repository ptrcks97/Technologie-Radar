import {Component, EventEmitter, Input, Output} from '@angular/core';
import {User} from '../../models/user.model';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {MatList, MatListItem} from '@angular/material/list';

@Component({
  selector: 'app-user-detail',
  imports: [
    MatCardHeader,
    MatCard,
    MatCardTitle,
    MatIcon,
    MatIconButton,
    MatListItem,
    MatCardContent,
    MatList
  ],
  templateUrl: './user-detail.component.html',
})
export class UserDetailComponent {
  @Input() expanded = false
  @Input({required:true}) user!: User

  @Output() userSelected = new EventEmitter<User>()
  @Output() onUserDelete = new EventEmitter<User>()
  @Output() onUserUpdate = new EventEmitter<User>()

  toggleExpanded(){
    this.userSelected.emit(this.user)
  }
}
