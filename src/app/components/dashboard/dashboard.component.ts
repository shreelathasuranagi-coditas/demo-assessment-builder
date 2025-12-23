import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { AssessmentService } from '../../services/assessment.service';
import { AuthService } from '../../services/auth.service';
import { Assessment } from '../../models/assessment';
import { CreateAssessmentDialogComponent } from './create-assessment-dialog/create-assessment-dialog.component';
import { ConfirmDialogComponent, ConfirmDialogData } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatCardModule,
    MatToolbarModule,
    MatDialogModule,
    MatDividerModule,
    ConfirmDialogComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  displayedColumns: string[] = ['name', 'category', 'status', 'lastUpdated', 'actions'];
  private assessmentService = inject(AssessmentService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  assessments$ = this.assessmentService.getAssessments();

  ngOnInit(): void {
    // Assessments are automatically loaded from service
  }

  onCreateAssessment(): void {
    const dialogRef = this.dialog.open(CreateAssessmentDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const assessment = this.assessmentService.createAssessment(result.name, result.category);
        this.router.navigate(['/assessments', assessment.assessmentId, 'details']);
      }
    });
  }

  onEditAssessment(assessment: Assessment): void {
    this.assessmentService.loadAssessment(assessment.assessmentId);
    this.router.navigate(['/assessments', assessment.assessmentId, 'details']);
  }

  onDeleteAssessment(assessmentId: string): void {
    const dialogData: ConfirmDialogData = {
      title: 'Delete Assessment',
      message: 'Are you sure you want to delete this assessment? This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      isDangerous: true,
      icon: 'delete'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.assessmentService.deleteAssessment(assessmentId);
      }
    });
  }

  onLogout(): void {
    const dialogData: ConfirmDialogData = {
      title: 'Sign Out',
      message: 'Are you sure you want to sign out? You will need to log in again to continue.',
      confirmText: 'Sign Out',
      cancelText: 'Cancel',
      isDangerous: false,
      icon: 'logout'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.authService.logout();
        this.router.navigate(['/login']);
      }
    });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
