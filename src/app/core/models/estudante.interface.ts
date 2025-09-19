import { Curso } from './curso.interface';

export interface Estudante {
    id?: number;
    primeiroNome: string;
    ultimoNome: string;
    dataNascimento: Date;
    email: string;
    telefone: string;
    cursosMatriculados?: Curso[];
    isAdmin: boolean;
}

export interface RegistroEstudante {
    primeiroNome: string;
    ultimoNome: string;
    dataNascimento: Date;
    email: string;
    telefone: string;
    senha: string;
}