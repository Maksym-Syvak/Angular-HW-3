import { Routes } from '@angular/router';
import { CoursesFilterPageComponent } from './pages/courses-filter-page/courses-filter-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'courses' },
  { path: 'courses', component: CoursesFilterPageComponent },
];
