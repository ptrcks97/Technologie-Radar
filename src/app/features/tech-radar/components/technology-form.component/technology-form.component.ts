import {Component, EventEmitter, Input, Output} from '@angular/core';
import {RadarRing} from '../../models/radar-ring';
import {RadarQuadrant} from '../../models/radar-quadrant';
import {TechnologyState} from '../../models/technology-state';
import {TechnologyModel} from '../../models/technology.model';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatCard} from '@angular/material/card';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-technology-form',
  imports: [
    MatCard,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatSelect,
    MatInput,
    MatButton,
    MatOption
  ],
  templateUrl: './technology-form.component.html',
  styleUrl: './technology-form.component.css',
})
export class TechnologyFormComponent {
  @Output() create = new EventEmitter<TechnologyModel>()
  private _initialValue: TechnologyModel | null = null;

  @Input() set initialValue(value: TechnologyModel | null| undefined) {
    this._initialValue = value ?? null
    if(!this._initialValue){
    return
    }
    this.form.patchValue({
      name: this._initialValue.name ?? '',
      quadrant: this._initialValue.quadrant ?? RadarQuadrant.LANGUAGES,
      ring: this._initialValue.ring ?? RadarRing.ADOPT,
      descriptionTechnology: this._initialValue.descriptionTechnology ?? '',
      description: this._initialValue.description ?? '',
      state: this._initialValue.state ?? TechnologyState.DRAFT,
    })
  }

  get initialValue(): TechnologyModel | null {
    return this._initialValue;
  }


  quadrants(): RadarQuadrant[]{
    return Object.values(RadarQuadrant) as RadarQuadrant[];
  }
  rings(): RadarRing[]{
    return Object.values(RadarRing) as RadarRing[];
  }

  form = new FormGroup({
    name: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    quadrant: new FormControl<RadarQuadrant>(RadarQuadrant.LANGUAGES, {
      nonNullable: true,
      validators: [Validators.required]
    }),
    ring: new FormControl<RadarRing>(RadarRing.ADOPT, {nonNullable: true, validators: [Validators.required]}),
    descriptionTechnology: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    description: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    state: new FormControl<TechnologyState>(TechnologyState.DRAFT, {nonNullable: true}),

  })

  submit(state: TechnologyState) {
    this.form.controls.state.setValue(state)
    if (state === TechnologyState.PUBLISHED && this.form.invalid) {
      this.form.markAllAsTouched()
      return
    }
    const v = this.form.getRawValue();
    const technology: TechnologyModel = {
      ...v,
      id: this.initialValue?.id,
      angle: this.initialValue?.angle ?? 0.05 + Math.random() * 0.9,
      radius: this.initialValue?.radius ?? 0.05 + Math.random() * 0.9
    }

    this.create.emit(technology);
    this.form.reset({
      name:'',
      quadrant: RadarQuadrant.LANGUAGES,
      ring: RadarRing.ADOPT,
      descriptionTechnology: '',
      description: '',
      state: TechnologyState.DRAFT,
    });
  }

  protected readonly TechnologyState = TechnologyState;
}
