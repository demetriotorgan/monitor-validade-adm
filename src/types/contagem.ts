export interface ContagemSugerida {
  batchId: string;
  codigoUnico: string;
  produtoNome: string;
  validade: string;
  categoriaNome: string;
  lote: string;
  periodo: 'espera' | 'alerta' | 'vence-hoje' | 'vencido';
  diasRestantes: number;
  esperancaAcumulada: number;
  incerteza: number;
  incertezaRelativa: number;
  valorEmRisco: number;
  status: 'aberta' | 'realizada';
}