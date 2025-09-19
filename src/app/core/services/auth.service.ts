import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { RegistroEstudante, Estudante } from '../models/estudante.interface';
import { RequisicaoLogin, RespostaAutenticacao } from '../models/autenticacao.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = environment.apiUrl;
  private readonly CHAVE_TOKEN = 'token';
  private readonly CHAVE_USUARIO = 'usuario';

  constructor(private http: HttpClient) {}

  registrar(estudante: RegistroEstudante): Observable<RespostaAutenticacao> {
    return this.http.post<RespostaAutenticacao>(`${this.API_URL}/usuarios/registro`, estudante)
      .pipe(
        tap(resposta => this.salvarSessao(resposta))
      );
  }

  login(credenciais: RequisicaoLogin): Observable<RespostaAutenticacao> {
    return this.http.post<RespostaAutenticacao>(`${this.API_URL}/auth/login`, credenciais)
      .pipe(
        tap(resposta => this.salvarSessao(resposta))
      );
  }

  logout(): void {
    localStorage.removeItem(this.CHAVE_TOKEN);
    localStorage.removeItem(this.CHAVE_USUARIO);
  }

  obterToken(): string | null {
    return localStorage.getItem(this.CHAVE_TOKEN);
  }

  obterUsuario(): Estudante | null {
    const usuarioJson = localStorage.getItem(this.CHAVE_USUARIO);
    return usuarioJson ? JSON.parse(usuarioJson) : null;
  }

  estaAutenticado(): boolean {
    return !!this.obterToken();
  }

  estaAdministrador(): boolean {
    const usuario = this.obterUsuario();
    return usuario ? usuario.isAdmin : false;
  }

  getCurrentUserId(): number | null {
    const usuario = this.obterUsuario();
    return usuario ? usuario.id! : null;
  }

  private salvarSessao(resposta: RespostaAutenticacao): void {
    localStorage.setItem(this.CHAVE_TOKEN, resposta.token);
    localStorage.setItem(this.CHAVE_USUARIO, JSON.stringify(resposta.usuario));
  }
}