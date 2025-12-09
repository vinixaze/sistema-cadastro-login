import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { UserService } from '../../services/user.service';
import { LoginRequest } from '../../models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials: LoginRequest = {
    username: '',
    password: ''
  };

  passwordVisible = false;
  loginSuccess = false;
  loginError = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  login() {
    this.userService.login(this.credentials).subscribe({
      next: (response) => {
        if (response.success) {
          this.loginSuccess = true;
          this.loginError = false;
        }
      },
      error: (error) => {
        this.loginError = true;
        this.loginSuccess = false;
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  goBack() {
    this.loginSuccess = false;
    this.credentials = { username: '', password: '' };
  }

  recoverPassword() {
    alert('Funcionalidade de recuperação de senha: Entre em contato com o administrador');
  }
}