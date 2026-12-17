export type StatusImportacao =
  | 'pendente'
  | 'processando'
  | 'concluida'
  | 'erro';

export interface ImportacaoCriada {
  importacaoId: string;
  status: StatusImportacao;
  totalLinhas: number;
}

export interface ImportacaoStatus {
  importacaoId: string;
  storeId: string;
  status: StatusImportacao;
  totalLinhas: number;
  linhaAtual: number;
  criados: number;
  jaExistentes: number;
  rejeitados: number;
  percentual: number;
  erro?: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface LinhaImportacao {
  linha: number;
  nome?: string;
  resultado: 'criado' | 'ja_existente' | 'rejeitado';
  motivo?: string;
}

export interface ImportacaoRelatorio extends ImportacaoStatus {
  linhas: LinhaImportacao[];
}