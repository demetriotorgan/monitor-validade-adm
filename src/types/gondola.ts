export interface Gondola {
  _id: string;
  storeId: string;
  nome: string;
  categoriaId?: string;
  ativo: boolean;
  criadoPor?: string;
  atualizadoPor?: string;
  criadoEm?: string;
  atualizadoEm?: string;
}

export interface CriarGondolaInput {
  storeId: string;
  nome: string;
  categoriaId?: string;
}