import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/tarefa.interface';
import { RegistroEstudoService, RegistroEstudo } from './registro-estudo.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  constructor(private http: HttpClient) {}

  // Métodos para compatibilidade com a interface existente
  getTasks(studentId: number, courseId: number): Observable<Task[]> {
    // Buscar matrículas do estudante e filtrar por curso
    return this.http.get<Task[]>(`${environment.apiUrl}/registros-estudo`);
  }

  getTask(studentId: number, courseId: number, taskId: number): Observable<Task> {
    return this.http.get<Task>(`${environment.apiUrl}/registros-estudo/${taskId}`);
  }

  createTask(task: Task): Observable<Task> {
    // Converter Task para RegistroEstudo
    const registro: RegistroEstudo = {
      estudanteId: task.estudanteId,
      matriculaId: task.cursoId, // Assumindo que cursoId é matriculaId
      data: task.data,
      categoria: task.categoria,
      descricao: task.descricao,
      tempoGasto: task.tempoGasto
    };
    
    return this.http.post<Task>(`${environment.apiUrl}/registros-estudo`, registro);
  }

  updateTask(task: Task): Observable<Task> {
    const registro: RegistroEstudo = {
      id: task.id,
      estudanteId: task.estudanteId,
      matriculaId: task.cursoId,
      data: task.data,
      categoria: task.categoria,
      descricao: task.descricao,
      tempoGasto: task.tempoGasto
    };
    
    return this.http.put<Task>(`${environment.apiUrl}/registros-estudo/${task.id}`, registro);
  }

  deleteTask(studentId: number, courseId: number, taskId: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/registros-estudo/${taskId}`);
  }
}