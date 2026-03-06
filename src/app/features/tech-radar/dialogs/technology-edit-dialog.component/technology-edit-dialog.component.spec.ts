import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnologyEditDialogComponent } from './technology-edit-dialog.component';
import {async} from 'rxjs';
import {RadarQuadrant} from '../../models/radar-quadrant';
import {TechnologyModel} from '../../models/technology.model';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

describe('TechnologyEditDialogComponent', () => {
  it('should create', async() => {
    const {component} = await setup()
    expect(component).toBeTruthy
  })
  it('cancel(): should close dialog', async() => {
    const {component, closeSpy} = await setup()
    component.cancel()
    expect(closeSpy).toHaveBeenCalledTimes(1)
  })
  it('save(): should not close when form is invalid', async() => {
    const {component, closeSpy} = await setup()
    component.form.get('name')?.setValue('')
    component.save()

    expect(closeSpy).toHaveBeenCalledTimes(0)
  })
  it('save(): should close the dialog when form is valid', async() => {
    const testData = {
      id:'111',
      name: 'test',
      quadrant: RadarQuadrant.LANGUAGES,
      descriptionTechnology: 'test description'
    }as unknown as TechnologyModel

    const{component, closeSpy} = await setup({testData})
    component.form.get('name')?.setValue('Test2')
    component.save()
    expect(closeSpy).toHaveBeenCalledTimes(1)
  })
});

const defaultProps: Props = {
  testData: {
    id:'111',
    name: 'test',
    quadrant: RadarQuadrant.LANGUAGES,
    descriptionTechnology: 'test description'
  }as unknown as TechnologyModel
}

async function setup(props: Partial<Props>=defaultProps) {
  const mergedProps = {...defaultProps, ...props};
  const closeSpy = vi.fn()
  await TestBed.configureTestingModule({
    imports: [TechnologyEditDialogComponent],
    providers: [
      {
        provide: MatDialogRef,
        useValue:{
          close: closeSpy
        }
      },
      {
        provide: MAT_DIALOG_DATA,
        useValue: mergedProps.testData
      }
    ]
  }).compileComponents()

  const fixture = TestBed.createComponent(TechnologyEditDialogComponent)
  const component = fixture.componentInstance
  fixture.detectChanges()

  return{
    fixture,
    component,
    closeSpy,
  }
}

interface Props{
  testData:TechnologyModel
}
