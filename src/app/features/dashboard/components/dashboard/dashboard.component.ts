import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { CourseService } from '../../../../core/services/course.service';
import { MatriculaService, Matricula } from '../../../../core/services/matricula.service';
import { Curso } from '../../../../core/models/curso.interface';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: any = null;
  isAdmin = false;
  enrolledCourses: Matricula[] = [];
  availableCourses: Curso[] = [];

  constructor(
    private authService: AuthService,
    private courseService: CourseService,
    private matriculaService: MatriculaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.obterUsuario();
    this.isAdmin = this.authService.estaAdministrador();
    
    // Debug para verificar status do admin
    console.log('Usuário:', this.user);
    console.log('É Admin:', this.isAdmin);
    console.log('isAdmin do usuário:', this.user?.isAdmin);
    
    if (this.user) {
      this.loadEnrolledCourses();
      this.loadAvailableCourses();
    }
  }

  loadEnrolledCourses(): void {
    this.matriculaService.getMatriculasEstudante().subscribe({
      next: (matriculas) => this.enrolledCourses = matriculas,
      error: (error) => console.error('Erro ao carregar matrículas:', error)
    });
  }

  loadAvailableCourses(): void {
    this.courseService.getCourses().subscribe({
      next: (courses) => {
        this.availableCourses = courses.filter(
          course => !this.enrolledCourses.some(enrolled => enrolled.cursoId === course.id)
        );
      },
      error: (error) => {
        console.error('Erro ao carregar cursos disponíveis:', error);
        // Para demonstração, vamos adicionar alguns cursos de exemplo
        this.availableCourses = [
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
          }
        ];
      }
    });
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  onManageCourses(): void {
    this.router.navigate(['/courses']);
  }

  onEnrollInCourses(): void {
    this.router.navigate(['/enrollment']);
  }

  onViewTasks(courseId: number): void {
    this.router.navigate(['/courses', courseId, 'tasks']);
  }
}
