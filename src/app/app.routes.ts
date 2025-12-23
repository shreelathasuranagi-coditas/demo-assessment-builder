import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AssessmentDetailsComponent } from './components/assessment-details/assessment-details.component';
import { QuestionBuilderComponent } from './components/question-builder/question-builder.component';
import { PreviewComponent } from './components/preview/preview.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '',
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: 'assessments/:id/details',
    component: AssessmentDetailsComponent,
    canActivate: [authGuard]
  },
  {
    path: 'assessments/:id/questions',
    component: QuestionBuilderComponent,
    canActivate: [authGuard]
  },
  {
    path: 'assessments/:id/preview',
    component: PreviewComponent,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
