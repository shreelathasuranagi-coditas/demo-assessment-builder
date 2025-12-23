import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { AssessmentCategory } from '../../../models/assessment';

@Component({
  selector: 'app-create-assessment-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './create-assessment-dialog.component.html',
  styleUrl: './create-assessment-dialog.component.scss'
})
export class CreateAssessmentDialogComponent {
  form: FormGroup;
  categories: AssessmentCategory[] = [
    'Oncology',
    'Hereditary Cancer',
    'Reproductive Health',
    'Other'
  ];

  constructor(
    private formBuilder: FormBuilder,
    private dialogRef: MatDialogRef<CreateAssessmentDialogComponent>
  ) {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      category: ['Oncology', Validators.required]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
