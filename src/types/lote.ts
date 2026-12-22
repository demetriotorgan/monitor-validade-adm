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

export interface EsperancaGondola {
  gondolaId: string;
  gondolaNomeSnapshot: string;
  quantidade: number;
}

export interface DerivadosLote {
  estoqueCerto: number;
  esperancas: EsperancaGondola[];
  zeroEmEstoque: boolean;
}