import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const senha = this.loginForm.value.senha;
      
      // Simular login de admin
      if (email === 'admin@teste.com' && senha === '123456') {
        const usuarioAdmin = {
          id: 1,
          primeiroNome: 'Admin',
          ultimoNome: 'Sistema',
          email: 'admin@teste.com',
          telefone: '11999999999',
          dataNascimento: new Date('1990-01-01'),
          isAdmin: true
        };
        
        const respostaSimulada = {
          token: 'token-simulado-123',
          usuario: usuarioAdmin
        };
        
        // Salvar no localStorage
        localStorage.setItem('token', respostaSimulada.token);
        localStorage.setItem('usuario', JSON.stringify(respostaSimulada.usuario));
        
        this.router.navigate(['/dashboard']);
      } else {
        // Simular login de estudante
        const usuarioEstudante = {
          id: 2,
          primeiroNome: 'João',
          ultimoNome: 'Silva',
          email: email,
          telefone: '11988888888',
          dataNascimento: new Date('1995-05-15'),
          isAdmin: false
        };
        
        const respostaSimulada = {
          token: 'token-estudante-456',
          usuario: usuarioEstudante
        };
        
        // Salvar no localStorage
        localStorage.setItem('token', respostaSimulada.token);
        localStorage.setItem('usuario', JSON.stringify(respostaSimulada.usuario));
        
        this.router.navigate(['/dashboard']);
      }
    }
  }
}