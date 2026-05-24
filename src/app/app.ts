import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterModule,
    NavbarComponent,
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './app.html'
})
export class AppComponent {

  constructor(private router: Router) {}

  mostrarNavbar(): boolean {
    return this.router.url !== '/';
  }

}