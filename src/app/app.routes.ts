import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserDetailComponent } from './user-detail/user-detail.component';

export const routes: Routes = [
  { path: '',        component: DashboardComponent },
  { path: 'users/:id', component: UserDetailComponent },
];
