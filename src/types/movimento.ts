export interface LoteConsultado {
  batchId: string;
  codigoUnico: string;
  lote: string;
  produtoNome: string;
  validade: string;
  quantidadeRecebida: number;
  categoriaId: string | null;
  unidadeSnapshot: string;
  quantidadeAtual: number;
  esperancaAcumulada: number;
  perdaAcumulada: number;
  incerteza: number;
  incertezaRelativa: number;
  zeroEmEstoque: boolean;
}

export interface RegistrarSaidaInput {
  storeId: string;
  codigoUnico: string;
  quantidade: number;
  idempotenciaChave: string;
}

export interface MovimentoItem {
  _id: string;
  tipo: string;
  sinal: string;
  quantidade: number;
  motivo?: string;
  movimentoOriginalId?: string;
  criadoEm: string;
}