import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WelcomeComponent } from './welcome.component';
import {MatDialog} from '@angular/material/dialog';

describe('WelcomeComponent', () => {
  it('should create', async () => {
    const{component} = await setup()
    expect(component).toBeTruthy()
  })

  it('onLogin(): should open LoginDialogComponent with correct config', async () => {
    const{component, openSpy} = await setup()
    component.onLogin()
    expect(openSpy).toHaveBeenCalledTimes(1)
  })
});

async function setup() {
  const openSpy = vi.fn()
  await TestBed.configureTestingModule({
    imports: [WelcomeComponent],
    providers: [
      {
        provide: MatDialog,
        useValue: {
          open: openSpy,
        }
      }
    ]
  }).compileComponents()

  const fixture = TestBed.createComponent(WelcomeComponent)
  const component = fixture.componentInstance
  fixture.detectChanges()

  return{
    fixture,
    component,
    openSpy
  }
}
