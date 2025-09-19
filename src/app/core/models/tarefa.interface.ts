export enum CategoriaTarefa {
    PESQUISA = 'PESQUISA',
    PRATICA = 'PRÁTICA',
    ASSISTIR_VIDEOAULA = 'ASSISTIR_VIDEOAULA'
}

export interface Tarefa {
    id?: number;
    estudanteId: number;
    cursoId: number;
    data: Date;
    categoria: CategoriaTarefa;
    descricao: string;
    tempoGasto: Date; // será usado para armazenar duração em incrementos de 30 minutos
    criadoEm?: Date;
    atualizadoEm?: Date;
}

export interface Task {
    id?: number;
    estudanteId: number;
    cursoId: number;
    data: Date;
    categoria: CategoriaTarefa;
    descricao: string;
    tempoGasto: Date; // será usado para armazenar duração em incrementos de 30 minutos
    criadoEm?: Date;
    atualizadoEm?: Date;
}