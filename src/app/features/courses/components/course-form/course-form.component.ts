import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService } from '../../../../core/services/course.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Curso } from '../../../../core/models/curso.interface';
import { courseEndDateValidator } from '../../validators/course-end-date.validator';

@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.css']
})
export class CourseFormComponent implements OnInit {
  courseForm: FormGroup;
  isEdit = false;
  courseId: number | null = null;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private courseService: CourseService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.courseForm = this.fb.group({
      nome: ['', [Validators.required]],
      descricao: ['', [Validators.required]],
      dataInicio: ['', [Validators.required]],
      dataFim: ['', [Validators.required]]
    }, { validators: courseEndDateValidator() });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.courseId = +id;
      this.loadCourse(this.courseId);
    }
  }

  loadCourse(id: number): void {
    this.courseService.getCourse(id).subscribe({
      next: (course) => {
        this.courseForm.patchValue({
          nome: course.nome,
          descricao: course.descricao,
          dataInicio: this.formatDate(new Date(course.dataInicio)),
          dataFim: this.formatDate(new Date(course.dataFim))
        });
      },
      error: (error) => {
        console.error('Error loading course:', error);
        this.errorMessage = 'Error loading course details';
      }
    });
  }

  onSubmit(): void {  
    if (this.courseForm.valid) {
      const courseData: Curso = {
        ...this.courseForm.value,
        criadoPor: this.authService.getCurrentUserId()!
      };

      if (this.isEdit && this.courseId) {
        this.courseService.updateCourse(this.courseId, courseData).subscribe({
          next: () => this.router.navigate(['/courses']),
          error: (error) => {
            console.error('Error updating course:', error);
            this.errorMessage = error.error?.message || 'Error updating course';
          }
        });
      } else {
        this.courseService.createCourse(courseData).subscribe({
          next: () => this.router.navigate(['/courses']),
          error: (error) => {
            console.error('Error creating course:', error);
            this.errorMessage = error.error?.message || 'Error creating course';
          }
        });
      }
    }
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  get minEndDate(): string {
    const startDate = this.courseForm.get('dataInicio')?.value;
    if (!startDate) return '';
    
    const date = new Date(startDate);
    date.setDate(date.getDate() + 1);
    return this.formatDate(date);
  }

  get maxEndDate(): string {
    const startDate = this.courseForm.get('dataInicio')?.value;
    if (!startDate) return '';
    
    const date = new Date(startDate);
    date.setMonth(date.getMonth() + 6);
    return this.formatDate(date);
  }

  get todayDate(): string {
    return this.formatDate(new Date());
  }
}