import {Component, inject} from '@angular/core';
import {TechnologyService} from '../../services/technology.service';
import {combineLatest, EMPTY, map, startWith, Subject, switchMap} from 'rxjs';
import {MatDialog} from '@angular/material/dialog';
import {AuthService} from '../../../auth/services/auth-service';
import {TechnologyModel} from '../../models/technology.model';
import {TechnologyEditResult, TechnologyEditRingResult} from '../../models/technology-edit';
import {
  TechnologyCreateDialogComponent
} from '../../dialogs/technology-create-dialog.component/technology-create-dialog.component';
import {TechnologyTableComponent} from '../../components/technology-table.component/technology-table.component';
import {
  TechnologyRadarDiagramComponent
} from '../../components/technology-radar-diagram.component/technology-radar-diagram.component';
import {AsyncPipe} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {UserRole} from '../../../user-management/models/user-role';
import {MatDivider} from '@angular/material/list';


@Component({
  selector: 'app-technology-radar',
  imports: [
    TechnologyTableComponent,
    TechnologyRadarDiagramComponent,
    AsyncPipe,
    MatButton,
    MatDivider
  ],
  templateUrl: './technology-radar.component.html',
  styleUrl: './technology-radar.component.css',
})
export class TechnologyRadarComponent {
  private readonly service = inject(TechnologyService);
  private readonly refresh$ = new Subject<void>();
  constructor(private readonly dialog:MatDialog) {}
  readonly auth = inject(AuthService);
  technologies$ = combineLatest([
    this.refresh$.pipe(startWith(void 0)),
    this.auth.user$
  ]).pipe(
    switchMap(([,user])=> {
        if(!user){
          this.auth.logout()
          return EMPTY;
        }
        return this.service.getAll().pipe(
          map(items => this.filterDraftsForRole(items, user.role))
        )
      }
    )
  )
  private filterDraftsForRole(items : TechnologyModel[], userRole: UserRole):TechnologyModel[] {
    return this.service.filterDraftsForRole(items, userRole)
  }


  onCreate(technology:TechnologyModel){
    this.service.addTechnology(technology).subscribe(()=>{
      this.refresh$.next()
    })
  }

  updateTechnology(technology:TechnologyEditResult){
    this.service.updateTechnology(technology).subscribe(()=>{
      this.refresh$.next()
    })
  }

  updateTechnologyRing(technology:TechnologyEditRingResult){
    this.service.updateTechnologyRing(technology).subscribe(()=>{
      this.refresh$.next()
    })
  }

  publishTechnology(technology:TechnologyModel){
    const ref = this.dialog.open(TechnologyCreateDialogComponent, {
      width: '720px',
      maxWidth: '720px',
      disableClose: false,
      autoFocus: false,
      data: technology,
    })

    ref.afterClosed().subscribe((updatedTechnology)=>{
      if(!updatedTechnology || !technology.id) return
      this.service.publishTechnology(technology.id, updatedTechnology).subscribe(()=>{
        this.refresh$.next()
      })
    })
  }

  onDeleteTechnology(technology:TechnologyModel){
    if(!technology.id) return
    this.service.deleteTechnology(technology.id).subscribe(()=>{
      this.refresh$.next()
    })
  }

  openCreateDialog(){
    const ref = this.dialog.open(TechnologyCreateDialogComponent, {
      width: '720px',
      maxWidth: '720px',
      disableClose: false,
      autoFocus: false,
    })

    ref.afterClosed().subscribe((createdTechnology)=>{
      if (!createdTechnology) return
      this.onCreate(createdTechnology);
    })
  }
}
