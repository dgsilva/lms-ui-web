import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Tarefa, CategoriaTarefa } from '../../../../core/models/tarefa.interface';
import { TaskService } from '../../../../core/services/task.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Curso } from '../../../../core/models/curso.interface';
import { CourseService } from '../../../../core/services/course.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Tarefa[] = [];
  course: Curso | null = null;
  showForm = false;
  selectedTask: Tarefa | null = null;
  errorMessage = '';
  taskCategories = Object.values(CategoriaTarefa);

  constructor(
    private taskService: TaskService,
    private courseService: CourseService,
    private authService: AuthService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const courseId = Number(this.route.snapshot.paramMap.get('courseId'));
    const studentId = this.authService.getCurrentUserId();

    if (!studentId) {
      this.errorMessage = 'Not authenticated';
      return;
    }

    this.loadCourse(courseId);
    this.loadTasks(studentId, courseId);
  }

  loadCourse(courseId: number): void {
    this.courseService.getCourse(courseId).subscribe({
      next: (course) => this.course = course,
      error: (error) => {
        console.error('Error loading course:', error);
        this.errorMessage = 'Error loading course details';
      }
    });
  }

  loadTasks(studentId: number, courseId: number): void {
    this.taskService.getTasks(studentId, courseId).subscribe({
      next: (tasks) => this.tasks = tasks,
      error: (error) => {
        console.error('Error loading tasks:', error);
        this.errorMessage = 'Error loading tasks';
      }
    });
  }

  onCreateTask(): void {
    this.selectedTask = null;
    this.showForm = true;
  }

  onEditTask(task: Tarefa): void {
    this.selectedTask = task;
    this.showForm = true;
  }

  onDeleteTask(task: Tarefa): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(task.estudanteId, task.cursoId, task.id!).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.id !== task.id);
        },
        error: (error) => {
          console.error('Error deleting task:', error);
          this.errorMessage = 'Error deleting task';
        }
      });
    }
  }

  onTaskSaved(task: Tarefa): void {
    if (this.selectedTask) {
      // Update existing task in the list
      const index = this.tasks.findIndex(t => t.id === task.id);
      if (index !== -1) {
        this.tasks[index] = task;
      }
    } else {
      // Add new task to the list
      this.tasks.push(task);
    }
    this.showForm = false;
    this.selectedTask = null;
  }

  onFormCancel(): void {
    this.showForm = false;
    this.selectedTask = null;
  }

  formatTimeSpent(date: Date): string {
    const hours = Math.floor(date.getHours());
    const minutes = date.getMinutes();
    return `${hours}h ${minutes}m`;
  }
}