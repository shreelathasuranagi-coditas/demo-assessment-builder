import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { AssessmentService } from '../../services/assessment.service';
import { Assessment, AssessmentCategory } from '../../models/assessment';

@Component({
  selector: 'app-assessment-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule
  ],
  templateUrl: './assessment-details.component.html',
  styleUrl: './assessment-details.component.scss'
})
export class AssessmentDetailsComponent implements OnInit {
  form: FormGroup;
  private assessmentService = inject(AssessmentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private formBuilder = inject(FormBuilder);
  
  assessment$ = this.assessmentService.getCurrentAssessment();
  categories: AssessmentCategory[] = [
    'Oncology',
    'Hereditary Cancer',
    'Reproductive Health',
    'Other'
  ];

  constructor() {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      category: ['Oncology', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.assessmentService.loadAssessment(params['id']);
      }
    });

    // Subscribe to current assessment changes to update form
    const current = this.assessment$();
    if (current) {
      this.form.patchValue({
        name: current.name,
        category: current.category,
        description: current.description
      });
    }
  }

  onNext(): void {
    if (this.form.valid) {
      const current = this.assessment$();
      if (current) {
        const updated: Assessment = {
          ...current,
          name: this.form.get('name')?.value,
          category: this.form.get('category')?.value,
          description: this.form.get('description')?.value
        };
        this.assessmentService.saveCurrentAssessment(updated);
        this.router.navigate(['/assessments', current.assessmentId, 'questions']);
      }
    }
  }

  onBack(): void {
    this.router.navigate(['/']);
  }
}
