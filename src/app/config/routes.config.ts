import {Routes} from '@angular/router';
import {WelcomeComponent} from '../features/auth/pages/welcome.component/welcome.component';
import {
  TechnologyRadarComponent
} from '../features/tech-radar/pages/technology-radar.component/technology-radar.component';
import {
  UserManagementComponent
} from '../features/user-management/pages/user-management.component/user-management.component';
import {authGuard} from '../features/auth/guards/auth.guard';
import {roleGuard} from '../features/auth/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full',
  },
  {
    path: 'welcome',
    component: WelcomeComponent,
  },
  {
    path: 'tech-radar',
    component: TechnologyRadarComponent,
    canActivate: [authGuard],
  },
  {
    path: 'user-management',
    component: UserManagementComponent,
    canActivate: [authGuard, roleGuard],
    data: {roles: ['CTO']},
  },
  {
    path: '**',
    redirectTo: 'welcome',
  }
]
