import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {TechnologyEditResult} from '../../models/technology-edit';
import {TechnologyModel} from '../../models/technology.model';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatButton} from '@angular/material/button';
import {RadarQuadrant} from '../../models/radar-quadrant';

@Component({
  selector: 'app-technology-edit-dialog.component',
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatFormField,
    MatLabel,
    MatSelect,
    ReactiveFormsModule,
    MatOption,
    MatInput,
    MatDialogActions,
    MatButton
  ],
  templateUrl: './technology-edit-dialog.component.html',
  styleUrl: './technology-edit-dialog.component.css',
})
export class TechnologyEditDialogComponent {

  quadrants(): RadarQuadrant[]{
    return Object.values(RadarQuadrant) as RadarQuadrant[];
  }

  form! : FormGroup
  constructor(private readonly fb: FormBuilder, private readonly ref: MatDialogRef<TechnologyEditDialogComponent, TechnologyEditResult>, @Inject(MAT_DIALOG_DATA) public data: TechnologyModel)
  {
    this.form = this.fb.group({
      name: [this.data.name ?? '', Validators.required],
      quadrant: [this.data.quadrant ?? null, Validators.required],
      descriptionTechnology: [this.data.descriptionTechnology ?? '', Validators.required],
    })
  }

  cancel(): void {
    this.ref.close();
  }

  save(): void {
    if (this.form.valid) {
      const v = this.form.getRawValue()
      this.ref.close({
        id: this.data.id!,
        name: v.name!,
        quadrant: v.quadrant!,
        descriptionTechnology: v.descriptionTechnology!
      });
    }
  }
}
