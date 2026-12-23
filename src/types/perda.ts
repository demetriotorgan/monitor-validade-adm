export interface LoteOpcaoPerda {
  _id: string;
  lote: string;
  codigoUnico: string;
  validade: string;
  quantidadeRecebida: number;
  unidadeControleSnapshot: string;
  produtoNome: string;
}

export interface RegistrarPerdaInput {
  storeId: string;
  codigoBarras?: string;
  codigoBalancaPlu?: string;
  codigoUnico?: string;
  quantidade: number;
  valorUnitario?: number;
  motivo: string;
  idempotenciaChave: string;
}