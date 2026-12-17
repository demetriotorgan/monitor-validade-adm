export interface CodigoFornecedor {
  fornecedor: string;
  cProd: string;
}

export interface Produto {
  _id: string;
  storeId: string;
  categoriaId: string;
  categoriaNome: string;
  categoriaSlug: string;
  codigoBarras?: string;
  codigoBalancaPlu?: string;
  nome: string;
  unidadeControle: string;
  codigosFornecedor: CodigoFornecedor[];
  vidaUtilTipicaDias?: number;
  antecedenciaPadraoDias?: number;
  ativo: boolean;
  origemCadastro: string;
}

export interface Paginacao {
  pagina: number;
  limite: number;
  total: number;
  totalPaginas: number;
  temAnterior: boolean;
  temProxima: boolean;
}

export interface ListarProdutosResposta {
  dados: Produto[];
  paginacao: Paginacao;
}

export interface CriarProdutoInput {
  storeId: string;
  categoriaId: string;
  nome: string;
  unidadeControle: string;
  codigoBarras?: string;
  codigoBalancaPlu?: string;
  vidaUtilTipicaDias?: number;
  antecedenciaPadraoDias?: number;
  codigosFornecedor?: CodigoFornecedor[];
}

export interface AtualizarProdutoInput {
  storeId: string;
  categoriaId?: string;
  nome?: string;
  unidadeControle?: string;
  codigoBarras?: string | null;
  codigoBalancaPlu?: string | null;
  vidaUtilTipicaDias?: number | null;
  antecedenciaPadraoDias?: number | null;
  codigosFornecedor?: CodigoFornecedor[];
  ativo?: boolean;
}