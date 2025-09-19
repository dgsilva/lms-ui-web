export interface RespostaAutenticacao {
    token: string;
    usuario: {
        id: number;
        primeiroNome: string;
        ultimoNome: string;
        email: string;
        telefone: string;
        dataNascimento: Date;
        isAdmin: boolean;
    };
}

export interface RequisicaoLogin {
    email: string;
    senha: string;
}