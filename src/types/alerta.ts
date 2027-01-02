export type FaseAlerta = 'emitido' | 'em-acao' | 'encerrado';
export type PeriodoLote = 'espera' | 'alerta' | 'vence-hoje' | 'vencido';
export type TipoAcaoAlerta =
  | 'assumiu'
  | 'remarcacao'
  | 'exposicao'
  | 'contagem'
  | 'perda'
  | 'observacao';
export type DesfechoAlerta =
  | 'vendido-ou-esgotado'
  | 'perda'
  | 'vencido'
  | 'recolhido-fornecedor'
  | 'outro';

export interface AlertaAberto {
  _id: string;
  storeId: string;
  batchId: string;
  codigoUnico: string;
  produtoNome: string;
  lote: string;
  validade: string;
  categoriaNome: string;
  quantidadeAtual: number;
  esperancaAcumulada: number;
  incerteza: number;
  responsavelId?: string;
  alertaAnteriorId?: string;
  fase: FaseAlerta;
  periodoNascimento: PeriodoLote;
  diasRestantesNascimento: number;
  quantidadeRiscoNascimento: number;
  valorRiscoNascimento: number;
  quantidadeRiscoAtual: number;
  valorRiscoAtual: number;
  periodoAtual: PeriodoLote;
  diasRestantesAtual: number;
  encerramento?: {
    desfecho: DesfechoAlerta;
    observacao?: string;
    encerradoPor: string;
    encerradoEm: string;
    quantidadeRiscoSnapshot: number;
    valorRiscoSnapshot: number;
  };
  criadoEm: string;
  atualizadoEm: string;
}

export interface AcaoAlerta {
  _id: string;
  storeId: string;
  alertaId: string;
  tipo: TipoAcaoAlerta;
  quantidadeAfetada?: number;
  precoAntes?: number;
  precoDepois?: number;
  contagemId?: string;
  perdaId?: string;
  observacao?: string;
  criadoPor: string;
  criadoEm: string;
}

export interface AlertaDetalhe extends AlertaAberto {
  acoes: AcaoAlerta[];
}