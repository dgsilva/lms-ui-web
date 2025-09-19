export interface Curso {
    id?: number;
    nome: string;
    descricao: string;
    dataInicio: Date;
    dataFim: Date;
    criadoPor: number; // ID do administrador
    estudantesMatriculados?: number[];
}

export interface Course {
    id?: number;
    nome: string;
    descricao: string;
    dataInicio: Date;
    dataFim: Date;
    criadoPor: number; // ID do administrador
    estudantesMatriculados?: number[];
}


export interface MatriculaCurso {
    estudanteId: number;
    cursoId: number;
    dataMatricula: Date;
}

export interface CursoEnrollment {
    studentId: number;
    courseId: number;
    enrollmentDate: Date;
}