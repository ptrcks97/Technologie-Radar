import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnologyCreateDialogComponent } from './technology-create-dialog.component';
import {TechnologyModel} from '../../models/technology.model';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

describe('TechnologyCreateDialogComponent', () => {
  it('should create', async() => {
    const {component} = await setup()
    expect(component).toBeTruthy
  })

  it('created(): should close dialog with given technology', async () =>{
    const {component, closeSpy} = await setup()
    const tech = {name: 'Test'} as unknown as TechnologyModel
    component.created(tech)
    expect(closeSpy).toHaveBeenCalledTimes(1)
    expect(closeSpy).toHaveBeenCalledWith(tech)
  })
  it('cancel(): should close dialog', async () =>{
    const {component, closeSpy} = await setup()
    component.cancel()
    expect(closeSpy).toHaveBeenCalledTimes(1)
    expect(closeSpy).toHaveBeenCalledWith(null)
  })
});

const defaultProps: Props={
  data:null
}
async function setup(props: Partial<Props> = defaultProps) {
  const mergedProps = {...defaultProps, ...props};
  const closeSpy = vi.fn()
  await TestBed.configureTestingModule({
    imports: [TechnologyCreateDialogComponent],
    providers: [
      {
        provide: MatDialogRef,
        useValue: {
          close: closeSpy
        }
      },
      {
        provide: MAT_DIALOG_DATA,
        useValue: {}
      }
    ]
  }).compileComponents();

  const fixture = TestBed.createComponent(TechnologyCreateDialogComponent);
  const component = fixture.componentInstance;
  fixture.detectChanges();

  return{
    fixture,
    component,
    closeSpy
  }
}

interface Props{
  data:TechnologyModel|null
}
