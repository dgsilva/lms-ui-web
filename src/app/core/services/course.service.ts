import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CursoEnrollment, Curso } from '../models/curso.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  constructor(private http: HttpClient) {}

  getCourses(): Observable<Curso[]> {
    return this.http.get<Curso[]>(`${environment.apiUrl}/cursos`);
  }

  getCourse(id: number): Observable<Curso> {
    return this.http.get<Curso>(`${environment.apiUrl}/cursos/${id}`);
  }

  createCourse(curso:Curso): Observable<Curso> {
    return this.http.post<Curso>(`${environment.apiUrl}/cursos`, curso);
  }

  updateCourse(id: number, curso: Curso): Observable<Curso> {
    return this.http.put<Curso>(`${environment.apiUrl}/cursos/${id}`, curso);
  }

  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/cursos/${id}`);
  }

  enrollInCourse(enrollment: CursoEnrollment): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/matriculas`, enrollment);
  }

  getEnrolledCourses(studentId: number): Observable<Curso[]> {
    return this.http.get<Curso[]>(`${environment.apiUrl}/matriculas/estudante`);
  }
}