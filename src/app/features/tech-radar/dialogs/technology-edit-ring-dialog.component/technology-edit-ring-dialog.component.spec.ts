import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnologyEditRingDialogComponent } from './technology-edit-ring-dialog.component';
import {RadarQuadrant} from '../../models/radar-quadrant';
import {TechnologyModel} from '../../models/technology.model';
import {TechnologyEditDialogComponent} from '../technology-edit-dialog.component/technology-edit-dialog.component';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {RadarRing} from '../../models/radar-ring';

describe('TechnologyEditRingDialogComponent', () => {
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
    component.form.get('description')?.setValue('')
    component.save()

    expect(closeSpy).toHaveBeenCalledTimes(0)
  })
  it('save(): should close the dialog when form is valid', async() => {
    const testData = {
      ring: RadarRing.HOLD,
      description: 'test description'
    }as unknown as TechnologyModel

    const{component, closeSpy} = await setup({testData})
    component.form.get('description')?.setValue('Testdescription2')
    component.save()
    expect(closeSpy).toHaveBeenCalledTimes(1)
  })
});

const defaultProps: Props = {
  testData: {
    quadrant: RadarRing.HOLD,
    description: 'test description'
  }as unknown as TechnologyModel
}

async function setup(props: Partial<Props>=defaultProps) {
  const mergedProps = {...defaultProps, ...props};
  const closeSpy = vi.fn()
  await TestBed.configureTestingModule({
    imports: [TechnologyEditRingDialogComponent],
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

  const fixture = TestBed.createComponent(TechnologyEditRingDialogComponent)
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
