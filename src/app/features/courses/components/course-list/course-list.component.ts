import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Curso } from '../../../../core/models/curso.interface';
import { CourseService } from '../../../../core/services/course.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.css']
})
export class CourseListComponent implements OnInit {
  courses: Curso[] = [];
  isAdmin = false;

  constructor(
    private courseService: CourseService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.estaAdministrador();
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe({
      next: (courses) => this.courses = courses,
      error: (error) => {
        console.error('Error loading courses:', error);
        // Para demonstração, vamos adicionar alguns cursos de exemplo
        this.courses = [
          {
            id: 1,
            nome: 'Angular Básico',
            descricao: 'Aprenda os fundamentos do Angular',
            dataInicio: new Date('2024-01-15'),
            dataFim: new Date('2024-03-15'),
            criadoPor: 1
          },
          {
            id: 2,
            nome: 'TypeScript Avançado',
            descricao: 'Domine TypeScript para desenvolvimento web',
            dataInicio: new Date('2024-02-01'),
            dataFim: new Date('2024-04-01'),
            criadoPor: 1
          },
          {
            id: 3,
            nome: 'React Fundamentals',
            descricao: 'Introdução ao React e seus conceitos principais',
            dataInicio: new Date('2024-03-01'),
            dataFim: new Date('2024-05-01'),
            criadoPor: 1
          }
        ];
      }
    });
  }

  onDelete(id: number): void {
    if (confirm('Tem certeza que deseja excluir este curso?')) {
      this.courseService.deleteCourse(id).subscribe({
        next: () => {
          this.loadCourses();
        },
        error: (error) => {
          console.error('Error deleting course:', error);
          alert('Erro ao excluir curso. Tente novamente.');
        }
      });
    }
  }

  onEdit(id: number): void {
    this.router.navigate(['/courses/edit', id]);
  }

  onNew(): void {
    this.router.navigate(['/courses/new']);
  }
}