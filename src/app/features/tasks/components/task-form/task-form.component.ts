import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Tarefa, CategoriaTarefa } from '../../../../core/models/tarefa.interface';
import { TaskService } from '../../../../core/services/task.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {
  @Input() task: Tarefa | null = null;
  @Input() courseId!: number;
  @Input() categories: CategoriaTarefa[] = [];
  @Output() taskSaved = new EventEmitter<Tarefa>();
  @Output() cancel = new EventEmitter<void>();

  taskForm: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private authService: AuthService
  ) {
    this.taskForm = this.fb.group({
      date: ['', Validators.required],
      category: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      timeSpent: ['', [Validators.required, Validators.pattern('^[0-9]{1,2}:[0-9]{2}$')]]
    });
  }

  ngOnInit(): void {
    if (this.task) {
      this.taskForm.patchValue({
        date: this.formatDate(new Date(this.task.data)),
        category: this.task.categoria,
        description: this.task.descricao,
        timeSpent: this.formatTime(this.task.tempoGasto)
      });
    }
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const studentId = this.authService.getCurrentUserId();
      if (!studentId) {
        this.errorMessage = 'Not authenticated';
        return;
      }

      const formValues = this.taskForm.value;
      const [hours, minutes] = formValues.timeSpent.split(':').map(Number);
      const timeSpent = new Date();
      timeSpent.setHours(hours, minutes, 0, 0);

      const taskData: Tarefa = {
        ...this.task,
        estudanteId: studentId,
        cursoId: this.courseId,
        data: new Date(formValues.date),
        categoria: formValues.category,
        descricao: formValues.description,
        tempoGasto: timeSpent
      };

      if (this.task?.id) {
        this.taskService.updateTask(taskData).subscribe({
          next: (updatedTask) => this.taskSaved.emit(updatedTask),
          error: (error) => {
            console.error('Error updating task:', error);
            this.errorMessage = 'Error updating task';
          }
        });
      } else {
        this.taskService.createTask(taskData).subscribe({
          next: (newTask) => this.taskSaved.emit(newTask),
          error: (error) => {
            console.error('Error creating task:', error);
            this.errorMessage = 'Error creating task';
          }
        });
      }
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  formatTime(date: Date): string {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  get validTimeIntervals(): string[] {
    const intervals: string[] = [];
    for (let hours = 0; hours < 24; hours++) {
      for (let minutes = 0; minutes < 60; minutes += 30) {
        intervals.push(
          `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
        );
      }
    }
    return intervals;
  }

  get todayDate(): string {
    return this.formatDate(new Date());
  }
}