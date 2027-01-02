import type { DesfechoAlerta, TipoAcaoAlerta } from '../../../types/alerta';

const ROTULOS_ACAO: Record<TipoAcaoAlerta, string> = {
  assumiu: 'Assumiu a tarefa',
  remarcacao: 'Remarcação',
  exposicao: 'Exposição em destaque',
  contagem: 'Contagem realizada',
  perda: 'Perda registrada',
  observacao: 'Observação',
};

const ROTULOS_DESFECHO: Record<DesfechoAlerta, string> = {
  'vendido-ou-esgotado': 'Vendido ou esgotado',
  perda: 'Perda',
  vencido: 'Vencido',
  'recolhido-fornecedor': 'Recolhido pelo fornecedor',
  outro: 'Outro',
};

export function rotuloAcao(tipo: TipoAcaoAlerta): string {
  return ROTULOS_ACAO[tipo];
}

export function rotuloDesfecho(desfecho: DesfechoAlerta): string {
  return ROTULOS_DESFECHO[desfecho];
}

export function formatarValor(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatarValidade(validade: string): string {
  const [ano, mes, dia] = validade.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function formatarDataHora(instante: string): string {
  return new Date(instante).toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}