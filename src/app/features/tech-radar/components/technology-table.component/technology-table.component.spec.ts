import {RadarQuadrant} from '../../models/radar-quadrant';
import {TechnologyModel} from '../../models/technology.model';
import {RadarRing} from '../../models/radar-ring';
import {TestBed} from '@angular/core/testing';
import {TechnologyTableComponent} from './technology-table.component';
import {MatDialog} from '@angular/material/dialog';
import {TechnologyState} from '../../models/technology-state';
import {of} from 'rxjs';
import {AuthService} from '../../../auth/services/auth-service';

describe('TechnologyTableComponent', () =>{
  it('should create', async()=>{
    const{component} = await setup()
    expect(component).toBeTruthy()
  })

  it(' should sort items when items input change', async()=>{
    const {component} = await setup()

    const items: TechnologyModel[] = [
      technology('ZTest', RadarQuadrant.TOOLS, RadarRing.ADOPT),
      technology('ATest', RadarQuadrant.TECHNIQUES, RadarRing.TRIAL),
      technology('BTest', RadarQuadrant.TECHNIQUES, RadarRing.ASSESS),
      technology('DTest', RadarQuadrant.PLATFORMS, RadarRing.HOLD),
    ]

    component.items = items

    expect(component.sortedItems.map(t=>t.name)).toEqual([
      'BTest',
      'ATest',
      'DTest',
      'ZTest',
    ])
  })

  it('deleteTechnology(): should emit deleteRequestet', async() => {
    const {component, deleteSpy} = await setup()
    component.deleteRequested.subscribe(deleteSpy)
    const t = technology('Test', RadarQuadrant.TOOLS, RadarRing.ADOPT)
    component.deleteTechnology(t)
    expect(deleteSpy).toHaveBeenCalledTimes(1)
  })

  it('requestPublished(): should emit publish', async() => {
    const{component, publishSpy} = await setup()
    component.publishRequested.subscribe(publishSpy)
    const t = technology('Test', RadarQuadrant.TOOLS, RadarRing.ADOPT);
    (component as any).requestPublished(t)
    expect(publishSpy).toHaveBeenCalledTimes(1)
    expect(publishSpy).toHaveBeenCalledWith(t)
  })
})

async function setup() {
  const dialogStub = {
    open: vi.fn()
  }
  const authServiceStub = {
    isLoggedIn$: of(false),
    user$: of(null),
    hasRole: vi.fn().mockReturnValue({isLoggedIn: false})
  }
  await TestBed.configureTestingModule({
    imports: [TechnologyTableComponent],
    providers: [
      {
        provide: MatDialog,
        useValue:dialogStub
      },
      {
        provide: AuthService,
        useValue:authServiceStub
      }
    ]
  }).compileComponents()

  const fixture = TestBed.createComponent(TechnologyTableComponent)
  const component = fixture.componentInstance

  const updateSpy = vi.fn()
  const deleteSpy = vi.fn()
  const publishSpy = vi.fn()

  fixture.detectChanges()

  return {
    fixture,
    component,
    dialogStub,
    deleteSpy,
    publishSpy,
    updateSpy
  }
}

function technology(name: string, quadrant: RadarQuadrant, ring: RadarRing): TechnologyModel{
  return {
    id: name,
    name,
    quadrant,
    ring,
    description: '',
    descriptionTechnology: '',
    state: TechnologyState.DRAFT,
    angle: 0.5,
    radius: 0.5
  }
}
