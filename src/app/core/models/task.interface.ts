export enum TaskCategory {
  PESQUISA = 'PESQUISA',
  PRATICA = 'PRÁTICA',
  ASSISTIR_VIDEOAULA = 'ASSISTIR_VIDEOAULA'
}

export interface Task {
  id?: number;
  studentId: number;
  courseId: number;
  date: Date;
  category: TaskCategory;
  description: string;
  timeSpent: Date; // will be used to store duration in 30-minute increments
  createdAt?: Date;
  updatedAt?: Date;
}