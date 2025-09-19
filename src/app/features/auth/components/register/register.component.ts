import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ageValidator } from '../../validators/age.validator';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      primeiroNome: ['', [Validators.required, Validators.minLength(2)]],
      ultimoNome: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      dataNascimento: ['', [Validators.required, ageValidator(16)]],
      telefone: ['', [Validators.required, Validators.pattern('^[0-9]{10,}$')]]
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.authService.registrar(this.registerForm.value).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: (error: any) => {
          if (error.status === 409) {
            this.errorMessage = 'Este email já está registrado';
          } else {
            this.errorMessage = error.error?.message || 'Ocorreu um erro durante o registro';
          }
        }
      });
    }
  }

  get minAgeDate(): Date {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 16);
    return date;
  }
}