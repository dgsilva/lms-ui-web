import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Matricula {
  id?: number;
  estudanteId: number;
  cursoId: number;
  dataMatricula: Date;
  status: 'ATIVA' | 'CANCELADA' | 'CONCLUIDA';
  curso?: {
    id: number;
    nome: string;
    descricao: string;
    dataInicio: Date;
    dataFim: Date;
  };
}

@Injectable({
  providedIn: 'root'
})
export class MatriculaService {
  constructor(private http: HttpClient) {}

  getMatriculasEstudante(): Observable<Matricula[]> {
    return this.http.get<Matricula[]>(`${environment.apiUrl}/matriculas/estudante`);
  }

  matricularEmCurso(matricula: { estudanteId: number; cursoId: number }): Observable<Matricula> {
    return this.http.post<Matricula>(`${environment.apiUrl}/matriculas`, matricula);
  }

  cancelarMatricula(matriculaId: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/matriculas/${matriculaId}`);
  }
}
