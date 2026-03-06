import {async} from 'rxjs';
import {TechnologyRadarDiagramComponent} from './technology-radar-diagram.component';
import {TestBed} from '@angular/core/testing';
import {RadarQuadrant} from '../../models/radar-quadrant';
import {RadarRing} from '../../models/radar-ring';
import {TechnologyState} from '../../models/technology-state';
import {TechnologyModel} from '../../models/technology.model';

describe ('Technology RadarDiagramComponent', () => {
  it('should create', async() => {
    const {component} = await setup()
    expect(component).toBeTruthy()
  })

  it('ringEdgeRadius(): should be scaled edge by geomtry.maxRadius', async() => {
    const{component} = await setup()
    const maxR = component.geometry.maxRadius

    expect(component.ringEdgeRadius(0)).toBe(0)
    expect(component.ringEdgeRadius(0.5)).toBeCloseTo(0.5 * maxR, 10)
    expect(component.ringEdgeRadius(1)).toBeCloseTo(maxR, 10)
  })

  it('itemPosition(): should return coordinates for a valid item', async() => {
    const {component} = await setup()
    const item = technology({
      quadrant: component.quadrants[0].key,
      ring: component.rings[0].key,
      angle: 0.3,
      radius: 0.5
    })
    const pos = component.itemPosition(item)
    expect(Number.isFinite(pos.x)).toBe(true)
    expect(Number.isFinite(pos.y)).toBe(true)
  })

  async function setup() {
    await TestBed.configureTestingModule({
      imports:[TechnologyRadarDiagramComponent]
    }).compileComponents()

    const fixture = TestBed.createComponent(TechnologyRadarDiagramComponent)
    const component = fixture.componentInstance

    component.items = []
    fixture.detectChanges()

    return{
      fixture,
      component
    }
  }
})

function technology(partial: Partial<TechnologyModel>):TechnologyModel {
  return {
    id:'1',
    name:'test',
    description:'test',
    descriptionTechnology: 'test',
    quadrant: RadarQuadrant.PLATFORMS,
    ring: RadarRing.HOLD,
    state: TechnologyState.DRAFT,
    angle: 0.5,
    radius: 0.5
  }
}
