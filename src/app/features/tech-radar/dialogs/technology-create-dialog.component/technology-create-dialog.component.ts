import {Component, Inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {TechnologyModel} from '../../models/technology.model';
import {TechnologyFormComponent} from '../../components/technology-form.component/technology-form.component';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-technology-create-dialog.component',
  imports: [
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    TechnologyFormComponent,
    MatButton
  ],
  templateUrl: './technology-create-dialog.component.html',
})
export class TechnologyCreateDialogComponent {
  constructor(
    private readonly dialogRef: MatDialogRef<TechnologyCreateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: TechnologyModel | null = null,
  ) {}

  created(tech:any){
    this.dialogRef.close(tech);
  }

  cancel() {
    this.dialogRef.close(null);
  }
}
