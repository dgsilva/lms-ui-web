import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tarefa } from '../models/tarefa.interface';
import { environment } from '../../../environments/environment';

export interface RegistroEstudo {
  id?: number;
  estudanteId: number;
  matriculaId: number;
  data: Date;
  categoria: string;
  descricao: string;
  tempoGasto: Date;
  criadoEm?: Date;
  atualizadoEm?: Date;
}

export interface CategoriaTarefa {
  id: number;
  nome: string;
  descricao: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegistroEstudoService {
  constructor(private http: HttpClient) {}

  getRegistrosEstudo(): Observable<RegistroEstudo[]> {
    return this.http.get<RegistroEstudo[]>(`${environment.apiUrl}/registros-estudo`);
  }

  getRegistrosPorMatricula(matriculaId: number): Observable<RegistroEstudo[]> {
    return this.http.get<RegistroEstudo[]>(`${environment.apiUrl}/registros-estudo/matricula/${matriculaId}`);
  }

  createRegistroEstudo(registro: RegistroEstudo): Observable<RegistroEstudo> {
    return this.http.post<RegistroEstudo>(`${environment.apiUrl}/registros-estudo`, registro);
  }

  updateRegistroEstudo(id: number, registro: RegistroEstudo): Observable<RegistroEstudo> {
    return this.http.put<RegistroEstudo>(`${environment.apiUrl}/registros-estudo/${id}`, registro);
  }

  deleteRegistroEstudo(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/registros-estudo/${id}`);
  }

  getCategoriasTarefas(): Observable<CategoriaTarefa[]> {
    return this.http.get<CategoriaTarefa[]>(`${environment.apiUrl}/categorias-tarefas`);
  }
}
