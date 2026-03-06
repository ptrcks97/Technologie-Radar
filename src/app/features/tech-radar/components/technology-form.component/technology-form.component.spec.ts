import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnologyFormComponent } from './technology-form.component';
import {RadarQuadrant} from '../../models/radar-quadrant';
import {RadarRing} from '../../models/radar-ring';
import {TechnologyState} from '../../models/technology-state';
import {TechnologyModel} from '../../models/technology.model';
import {FormsModule} from '@angular/forms';

describe('TechnologyFormComponent', () => {
  it('should create', async() => {
    const{component} = await setup()
    expect(component).toBeTruthy()
  })
  it('quadrants(): should return all Quadrant values', async () => {
    const{component} = await setup()
    expect(component.quadrants()).toEqual(Object.values(RadarQuadrant) as RadarQuadrant[])
  })
  it('rings(): should return all Ring values', async () => {
    const{component} = await setup()
    expect(component.rings()).toEqual(Object.values(RadarRing) as RadarRing[])
  })

  it('submit(PUBLISHED): should emit when form is valid', async () => {
    const{component, emitSpy} = await setup()
    const initial: TechnologyModel ={
      id:'111',
      name:'TestTechnology',
      quadrant: RadarQuadrant.TECHNIQUES,
      ring: RadarRing.ADOPT,
      descriptionTechnology: 'Test description', description: 'Test description',
      state: TechnologyState.DRAFT,
      angle: 0.1,
      radius: 0.4,
    }

    component.form.setValue({
      name:'TestTechnology',
      quadrant: RadarQuadrant.TECHNIQUES,
      ring: RadarRing.ADOPT,
      descriptionTechnology: 'Test description',
      description: 'Test description',
      state: TechnologyState.DRAFT,
    })
    component.submit(TechnologyState.PUBLISHED)
    expect(emitSpy).toHaveBeenCalledTimes(1)
  })

    it('submit(PUBLISHED): should not emit when form is invalid', async () => {
      const{component, emitSpy} = await setup()
      expect(component.form.invalid).toBe(true)
      component.submit(TechnologyState.PUBLISHED)
      expect(emitSpy).not.toHaveBeenCalled()
    })

    it('submit(DRAFT): should emit even if form is invalid', async () => {
      const{component, emitSpy} = await setup()

      component.submit(TechnologyState.DRAFT)
      expect(emitSpy).toHaveBeenCalledTimes(1)

      const emitted: TechnologyModel = emitSpy.mock.calls[0][0]
      expect(emitted.state).toBe(TechnologyState.DRAFT)
  })
});

const defaultProps: Props = {
  initialValue: null
}

async function setup(props: Partial<Props> = defaultProps) {
  const mergedProps: Props = {...defaultProps, ...props};
  const emitSpy = vi.fn()
  await TestBed.configureTestingModule({
    imports: [TechnologyFormComponent],
  }).compileComponents();

  const fixture = TestBed.createComponent(TechnologyFormComponent);
  const component = fixture.componentInstance;

  component.create.emit = emitSpy;
  component.initialValue = mergedProps.initialValue;
  fixture.detectChanges()

  return{
    fixture,
    component,
    emitSpy,
  }
}

interface Props{
  initialValue: TechnologyModel | null
}
