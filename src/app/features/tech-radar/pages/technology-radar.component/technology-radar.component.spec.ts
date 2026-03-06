import {TestBed } from '@angular/core/testing';

import { TechnologyRadarComponent } from './technology-radar.component';
import {firstValueFrom, of, Subject, take} from 'rxjs';
import {UserRole} from '../../../user-management/models/user-role';
import {TechnologyModel} from '../../models/technology.model';
import {TechnologyService} from '../../services/technology.service';
import {AuthService} from '../../../auth/services/auth-service';
import {MatDialog} from '@angular/material/dialog';

describe('TechnologyRadarComponent', () => {
  it('should create', async() => {
    const{component} = await setup()
    expect(component).toBeTruthy()
  })

  it('technologies$ should call logout when no user is logged in', async() => {
    const{component, authUser$, logoutSpy, getAllSpy} = await setup()
    const emissions = firstValueFrom(component.technologies$.pipe(take(1)))
    authUser$.next(null)
    await Promise.resolve()
    expect(logoutSpy).toHaveBeenCalledTimes(1)
    expect(getAllSpy).toHaveBeenCalledTimes(0)
  })

  it('technologies$ should call getAll with filters if cto is logged in', async() => {
    const items: TechnologyModel[] = [
      {id: '111', name: 'test'} as any,
      {id: '222', name: 'test2'} as any,
    ]
    const filtered: TechnologyModel[] = [
      {id: '222', name: 'test2'} as any,
    ]
    const{component, authUser$, logoutSpy, getAllSpy, filterSpy} = await setup({
      getAllResults: items,
    })
    const emissions = firstValueFrom(component.technologies$.pipe(take(1)))
    authUser$.next({role: UserRole.CTO} as any)
    await Promise.resolve()
    expect(getAllSpy).toHaveBeenCalledTimes(1)
    expect(filterSpy).toHaveBeenCalledTimes(1)
    expect(filterSpy).toHaveBeenCalledWith(items, UserRole.CTO)
  })

  it('openCreateDialog() should open dialog', async() => {
    const{component, openSpy} = await setup()
    component.openCreateDialog()
    expect(openSpy).toHaveBeenCalledTimes(1)
  })
  it('publishTechnologies() should not publish when afterClosed returns null', async() => {
    const tech = {id: '111', name: 'test'} as TechnologyModel
    const {component, publishSpy} = await setup({
      dialogAfterClose: null,
    })
    component.publishTechnology(tech)
    expect(publishSpy).toHaveBeenCalledTimes(0)
  })

  it('publishTechnologies() should publish after close', async() => {
    const tech = {id: '111', name: 'test'} as TechnologyModel
    const updated = {name: 'updatedTest'} as TechnologyModel
    const {component, openSpy, publishSpy} = await setup({
      dialogAfterClose: updated,
    })
    component.publishTechnology(tech)

    expect(publishSpy).toHaveBeenCalledTimes(1)
  })

  it('onDeleteTechnologies() should not without id', async() => {
    const tech = {name: 'test'} as TechnologyModel
    const {component, deleteSpy}= await setup()
    component.onDeleteTechnology(tech)
    expect(deleteSpy).toHaveBeenCalledTimes(0)
  })

  it('onDeleteTechnologies() should delete technology', async() => {
    const tech = {id:'111', name: 'test'} as TechnologyModel
    const {component, deleteSpy}= await setup()
    component.onDeleteTechnology(tech)
    expect(deleteSpy).toHaveBeenCalledTimes(1)
  })

});


const defaultProps: Props = {
  getAllResults: [],
  filterResults: [],
  dialogAfterClose: null
}

async function setup(props: Partial<Props>=defaultProps) {
  const mergedProps = {...defaultProps, ...props};

  const getAllSpy = vi.fn().mockReturnValue(of(mergedProps.getAllResults))
  const filterSpy = vi.fn().mockReturnValue(of(mergedProps.filterResults))

  const addTechnologySpy = vi.fn().mockReturnValue(of(void 0))
  const updateTechnologySpy = vi.fn().mockReturnValue(of(void 0))
  const updateTechnologyRingSpy = vi.fn().mockReturnValue(of(void 0))
  const publishSpy = vi.fn().mockReturnValue(of(void 0))
  const deleteSpy = vi.fn().mockReturnValue(of(void 0))

  const authUser$ = new Subject<any>()
  const logoutSpy = vi.fn()

  const openSpy = vi.fn().mockReturnValue({
    afterClosed: () => of(mergedProps.dialogAfterClose)
  })

  await TestBed.configureTestingModule({
    imports: [TechnologyRadarComponent],
    providers: [
      {
        provide: TechnologyService,
        useValue:{
          getAll: getAllSpy,
          getAllResults: getAllSpy,
          //filterResults: filterSpy,
          addTechnology: addTechnologySpy,
          updateTechnology: updateTechnologySpy,
          updateTechnologyRing: updateTechnologySpy,
          publishTechnology: publishSpy,
          filterDraftsForRole: filterSpy,
          deleteTechnology: deleteSpy,
        }
      },
      {
        provide: AuthService,
        useValue: {
          user$: authUser$.asObservable(),
          logout: logoutSpy,
        }
      },
      {
        provide: MatDialog,
        useValue: {
          open: openSpy,
        }
      }
    ]
  }).compileComponents()

  const fixture = TestBed.createComponent(TechnologyRadarComponent)
  const component = fixture.componentInstance

  return{
    fixture,
    component,
    openSpy,
    getAllSpy,
    filterSpy,
    addTechnologySpy,
    updateTechnologySpy,
    updateTechnologyRingSpy,
    publishSpy,
    deleteSpy,
    logoutSpy,
    authUser$,
  }
}

interface Props{
  getAllResults: TechnologyModel[]
  filterResults: TechnologyModel[]
  dialogAfterClose: TechnologyModel | null
}
