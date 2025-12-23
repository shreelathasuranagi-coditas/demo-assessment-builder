import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mock-2');
  isLoggedIn = signal(false);

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.isLoggedIn.set(this.authService.getIsLoggedIn()());
    // Redirect to login if no session
    if (!this.isLoggedIn() && this.router.url !== '/login') {
      this.router.navigate(['/login']);
    }
  }
}


