export type StatusRecebimento =
  | 'pendente'
  | 'processando'
  | 'concluida'
  | 'erro';

export interface RecebimentoCriado {
  importacaoId: string;
  status: StatusRecebimento;
  totalLinhas: number;
}

export interface RecebimentoStatus {
  importacaoId: string;
  storeId: string;
  status: StatusRecebimento;
  totalLinhas: number;
  linhaAtual: number;
  aceitos: number;
  rejeitados: number;
  percentual: number;
  erro?: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface LinhaRecebimento {
  linha: number;
  resultado: 'aceito' | 'rejeitado';
  motivo?: string;
  batchId?: string;
}

export interface RecebimentoRelatorio extends RecebimentoStatus {
  linhas: LinhaRecebimento[];
}