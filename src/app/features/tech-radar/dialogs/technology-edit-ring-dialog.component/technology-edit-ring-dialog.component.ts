import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {TechnologyModel} from '../../models/technology.model';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {RadarRing} from '../../models/radar-ring';
import {TechnologyEditRingResult} from '../../models/technology-edit';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-technology-edit-ring-dialog.component',
  imports: [
    MatLabel,
    MatFormField,
    MatSelect,
    MatOption,
    MatInput,
    ReactiveFormsModule,
    MatButton,
    MatDialogActions,
    MatDialogTitle,
    MatDialogContent
  ],
  templateUrl: './technology-edit-ring-dialog.component.html',
  styleUrl: './technology-edit-ring-dialog.component.css',
})
export class TechnologyEditRingDialogComponent {
  protected readonly rings =[
    RadarRing.ADOPT,
    RadarRing.HOLD,
    RadarRing.ASSESS,
    RadarRing.TRIAL,
  ]

  form! : FormGroup
  constructor(
    private readonly fb: FormBuilder,
    private readonly ref: MatDialogRef<TechnologyEditRingDialogComponent, TechnologyEditRingResult>,
    @Inject(MAT_DIALOG_DATA) public data: TechnologyModel
  ) {
    this.form = this.fb.group({
      ring: [this.data.ring ?? null, Validators.required],
      description: [this.data.description ?? '', Validators.required],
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
        ring: v.ring!,
        description: v.description!,
      });
    }
  }
}
