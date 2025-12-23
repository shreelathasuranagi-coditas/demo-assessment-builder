import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['demo@clinical.com', [Validators.required, Validators.email]],
      password: ['demo123', Validators.required],
      role: ['clinician', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set(null);

      const { email, password, role } = this.loginForm.value;

      // Simulate API delay
      setTimeout(() => {
        if (this.authService.login(email, password, role)) {
          this.router.navigate(['/']);
        } else {
          this.errorMessage.set('Invalid credentials. Please try again.');
          this.isLoading.set(false);
        }
      }, 500);
    }
  }

  demoLogin(role: 'admin' | 'clinician'): void {
    const email = role === 'admin' ? 'admin@clinical.com' : 'demo@clinical.com';
    this.loginForm.patchValue({ email, role });
    setTimeout(() => this.onSubmit(), 100);
  }

  hidePassword = signal(true);

  togglePasswordVisibility(): void {
    this.hidePassword.update(val => !val);
  }
}
