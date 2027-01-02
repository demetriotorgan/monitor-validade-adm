import type { AlertaAberto, DesfechoAlerta } from '../../../types/alerta';

export function formatarValor(valor: number) {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
}

export function detalhePrioritario(alerta: AlertaAberto) {
    const prazo =
        alerta.diasRestantesAtual < 0
            ? `vencido há ${Math.abs(alerta.diasRestantesAtual)} dias`
            : alerta.diasRestantesAtual === 0
              ? 'vence hoje'
              : `vence em ${alerta.diasRestantesAtual} dias`;
    return `Lote ${alerta.lote} · ${prazo}`;
}

export function rotuloDesfecho(desfecho?: DesfechoAlerta) {
    if (desfecho === 'vendido-ou-esgotado') return 'Vendido ou esgotado';
    if (desfecho === 'perda') return 'Perda';
    if (desfecho === 'vencido') return 'Vencido';
    if (desfecho === 'recolhido-fornecedor') return 'Recolhido pelo fornecedor';
    return 'Outro';
}

export function formatarDataEncerramento(iso?: string) {
    if (!iso) return '';
    const data = new Date(iso);
    return data.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
}