export interface Lote {
  _id: string;
  lote: string;
  codigoUnico: string;
  validade: string;
  quantidadeRecebida: number;
  unidadeControleSnapshot: string;
  origemLote: 'fornecedor' | 'producao_loja';
  valorLote: number;
  antecedenciaDiasSnapshot: number;
  produtoNome: string;
  produtoCodigoBarras?: string;
  produtoCodigoBalancaPlu?: string;
}