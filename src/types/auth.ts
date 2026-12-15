export type CargoUsuario = 'ADMIN' | 'SUPERVISOR' | 'OPERADOR';

export interface Usuario {
  _id: string;
  nome: string;
  email: string;
  cargo: CargoUsuario;
  storeIds: string[];
  ativo: boolean;
  ultimoLogin?: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface Loja {
  _id: string;
  nome: string;
  slug: string;
  ativo: boolean;
  criadoEm: string;
  atualizadoEm: string;
}