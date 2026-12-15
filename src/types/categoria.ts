export interface Categoria {
  _id: string;
  storeId: string;
  nome: string;
  slug: string;
  antecedenciaPadraoDias?: number;
  ativo: boolean;
  descricao?: string;
  criadoPor?: string;
  atualizadoPor?: string;
  criadoEm: string;
  atualizadoEm: string;
}