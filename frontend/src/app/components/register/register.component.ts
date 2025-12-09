import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheet, MatBottomSheetModule, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserService } from '../../services/user.service';
import { CepService } from '../../services/cep.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-bottom-sheet',
  template: `
    <div style="padding: 20px;">
      <h3>Informações Adicionais</h3>
      <mat-form-field appearance="outline" style="width: 100%;">
        <mat-label>Digite suas informações</mat-label>
        <textarea matInput [(ngModel)]="data" name="extraInfo" rows="4" (keydown.enter)="$event.stopPropagation()"></textarea>
      </mat-form-field>
      <div style="display: flex; gap: 10px;">
        <button mat-raised-button color="primary" (click)="save()" style="flex: 1;">
          Salvar
        </button>
        <button mat-raised-button (click)="cancel()" style="flex: 1;">
          Cancelar
        </button>
      </div>
    </div>
  `,
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule]
})
export class BottomSheetComponent {
  data: string = '';

  constructor(private bottomSheetRef: MatBottomSheetRef<BottomSheetComponent>) {}

  save() {
    this.bottomSheetRef.dismiss(this.data);
  }

  cancel() {
    this.bottomSheetRef.dismiss();
  }
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatBottomSheetModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: User = {
    username: '',
    password: '',
    email: '',
    additionalInfo: '',
    cep: '',
    street: '',
    neighborhood: '',
    city: '',
    state: ''
  };

  passwordVisible = false;
  passwordErrors: string[] = [];
  loadingCep = false;
  cepError = false;

  constructor(
    private userService: UserService,
    private cepService: CepService,
    private bottomSheet: MatBottomSheet,
    private router: Router,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  onKeyDown(event: KeyboardEvent, nextInput?: HTMLElement) {
    if (event.key === 'Enter') {
      event.preventDefault();
      if (nextInput) {
        nextInput.focus();
      }
    }
  }

  formatCep(event: any) {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length > 8) {
      value = value.substring(0, 8);
    }
    this.user.cep = value;
  }

  validatePassword() {
    this.passwordErrors = [];
    
    if (this.user.password.length < 8) {
      this.passwordErrors.push('Mínimo 8 caracteres');
    }
    if (!/[A-Z]/.test(this.user.password)) {
      this.passwordErrors.push('Letra maiúscula');
    }
    if (!/[a-z]/.test(this.user.password)) {
      this.passwordErrors.push('Letra minúscula');
    }
    if (!/[0-9]/.test(this.user.password)) {
      this.passwordErrors.push('Número');
    }
    if (!/[!@#$%^&*]/.test(this.user.password)) {
      this.passwordErrors.push('Caractere especial (!@#$%^&*)');
    }
  }

  isPasswordValid(): boolean {
    return this.passwordErrors.length === 0 && this.user.password.length > 0;
  }

  buscarCep() {
    const cepLimpo = (this.user.cep ?? '').replace(/\D/g, '');
    
    if (cepLimpo.length === 8) {
      this.loadingCep = true;
      this.cepError = false;
      
      this.cepService.buscarCep(cepLimpo).subscribe({
        next: (data) => {
          this.loadingCep = false;
          if (data.erro) {
            this.cepError = true;
            this.snackBar.open('CEP não encontrado', 'Fechar', { duration: 3000 });
          } else {
            this.user.street = data.logradouro;
            this.user.neighborhood = data.bairro;
            this.user.city = data.localidade;
            this.user.state = data.uf;
            this.snackBar.open('Endereço encontrado!', 'OK', { duration: 2000 });
          }
        },
        error: (error) => {
          this.loadingCep = false;
          this.cepError = true;
          this.snackBar.open('Erro ao buscar CEP', 'Fechar', { duration: 3000 });
        }
      });
    }
  }

  openBottomSheet() {
    const sheetRef = this.bottomSheet.open(BottomSheetComponent);
    
    sheetRef.instance.data = this.user.additionalInfo || '';
    
    sheetRef.afterDismissed().subscribe(result => {
      if (result !== undefined && result !== null) {
        this.user.additionalInfo = result;
        this.cdr.detectChanges();
        setTimeout(() => {
          const infoDisplay = document.querySelector('.info-display');
          if (infoDisplay) {
            infoDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 100);
      }
    });
  }

  register() {
    if (!this.isPasswordValid()) {
      this.snackBar.open('A senha não atende aos requisitos mínimos', 'Fechar', { duration: 4000 });
      return;
    }

    this.userService.register(this.user).subscribe({
      next: (response) => {
        this.snackBar.open('✅ Cadastro realizado com sucesso!', 'OK', { 
          duration: 3000,
          panelClass: ['success-snackbar']
        });
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (error) => {
        console.log('Erro completo:', error);
        
        if (error.status === 400 && error.error && typeof error.error === 'string' && error.error.includes('already exists')) {
          this.snackBar.open('❌ Este usuário já existe! Escolha outro nome de usuário.', 'Fechar', { 
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        } else if (error.status === 500) {
          this.snackBar.open('❌ Erro no servidor. Tente novamente mais tarde.', 'Fechar', { 
            duration: 4000,
            panelClass: ['error-snackbar']
          });
        } else {
          this.snackBar.open('❌ Erro ao realizar cadastro. Tente novamente.', 'Fechar', { 
            duration: 4000,
            panelClass: ['error-snackbar']
          });
        }
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}