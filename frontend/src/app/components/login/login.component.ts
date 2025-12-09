import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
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
    MatIconModule,
    MatSnackBarModule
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
  isSubmitting = false;

  constructor(
    private userService: UserService,
    private router: Router,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  login(event?: Event) {
    if (event) {
      event.preventDefault();
    }
    
    if (this.isSubmitting) {
      return;
    }
    
    if (!this.credentials.username || !this.credentials.password) {
      this.snackBar.open('Preencha todos os campos', 'OK', { duration: 3000 });
      return;
    }
    
    this.isSubmitting = true;
    this.loginError = false;
    
    this.userService.login(this.credentials).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        if (response.success) {
          this.loginSuccess = true;
          this.loginError = false;
          this.cdr.detectChanges(); // FORÇA DETECÇÃO DE MUDANÇAS
        }
      },
      error: (error) => {
        this.isSubmitting = false;
        this.loginError = true;
        this.loginSuccess = false;
        this.cdr.detectChanges(); // FORÇA DETECÇÃO DE MUDANÇAS
        
        if (error.status === 401) {
          this.snackBar.open('❌ Credenciais inválidas', 'Fechar', { 
            duration: 4000,
            panelClass: ['error-snackbar']
          });
        } else {
          this.snackBar.open('❌ Erro ao fazer login', 'Fechar', { 
            duration: 4000,
            panelClass: ['error-snackbar']
          });
        }
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  goBack() {
    this.loginSuccess = false;
    this.credentials = { username: '', password: '' };
    this.cdr.detectChanges(); // FORÇA DETECÇÃO DE MUDANÇAS
  }

  recoverPassword() {
    alert('Funcionalidade de recuperação de senha: Entre em contato com o administrador');
  }
}