import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../../../core/services/course.service';
import { MatriculaService, Matricula } from '../../../../core/services/matricula.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Curso } from '../../../../core/models/curso.interface';

@Component({
  selector: 'app-enrollment-list',
  templateUrl: './enrollment-list.component.html',
  styleUrls: ['./enrollment-list.component.css']
})
export class EnrollmentListComponent implements OnInit {
  availableCourses: Curso[] = [];
  enrolledCourses: Matricula[] = [];
  errorMessage = '';

  constructor(
    private courseService: CourseService,
    private matriculaService: MatriculaService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    const studentId = this.authService.getCurrentUserId();
    if (!studentId) {
      this.errorMessage = 'Não autenticado';
      return;
    }

    // Load enrolled courses
    this.matriculaService.getMatriculasEstudante().subscribe({
      next: (matriculas) => {
        this.enrolledCourses = matriculas;
        this.loadAvailableCourses();
      },
      error: (error) => {
        console.error('Erro ao carregar matrículas:', error);
        this.errorMessage = 'Erro ao carregar matrículas';
      }
    });
  }

  loadAvailableCourses(): void {
    this.courseService.getCourses().subscribe({
      next: (courses) => {
        // Filter out already enrolled courses
        this.availableCourses = courses.filter(
          course => !this.enrolledCourses.some(enrolled => enrolled.cursoId === course.id)
        );
      },
      error: (error) => {
        console.error('Erro ao carregar cursos disponíveis:', error);
        this.errorMessage = 'Erro ao carregar cursos disponíveis';
      }
    });
  }

  onEnroll(courseId: number): void {
    const studentId = this.authService.getCurrentUserId();
    if (!studentId) {
      this.errorMessage = 'Não autenticado';
      return;
    }

    if (this.enrolledCourses.length >= 3) {
      this.errorMessage = 'Você não pode se matricular em mais de 3 cursos simultaneamente';
      return;
    }

    this.matriculaService.matricularEmCurso({
      estudanteId: studentId,
      cursoId: courseId
    }).subscribe({
      next: () => {
        this.loadCourses();
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Erro ao se matricular no curso:', error);
        this.errorMessage = error.error?.message || 'Erro ao se matricular no curso';
      }
    });
  }

  onCancelEnrollment(matriculaId: number): void {
    if (confirm('Tem certeza que deseja cancelar esta matrícula?')) {
      this.matriculaService.cancelarMatricula(matriculaId).subscribe({
        next: () => {
          this.loadCourses();
        },
        error: (error) => {
          console.error('Erro ao cancelar matrícula:', error);
          this.errorMessage = 'Erro ao cancelar matrícula';
        }
      });
    }
  }
}