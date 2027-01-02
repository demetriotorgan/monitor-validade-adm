import {
    CalendarDays,
    CheckCircle2,
    Package,
    TriangleAlert,
    UserRound,
} from 'lucide-react';
import {
    formatarDataHora,
    formatarValidade,
    formatarValor,
    rotuloDesfecho,
} from '../utils/alertaDetalhe';
import type { AlertaDetalhe as AlertaDetalheTipo } from '../../../types/alerta';

export function ResumoAlerta({ detalhe }: { detalhe: AlertaDetalheTipo }) {
    return (
        <article className="alerta-cartao">
            <p>
                <TriangleAlert size={16} /> Valor em risco{' '}
                {formatarValor(detalhe.valorRiscoAtual)} · {detalhe.quantidadeRiscoAtual}{' '}
                em risco · {detalhe.diasRestantesAtual} dias restantes
            </p>
            <p>
                <CalendarDays size={16} /> Validade {formatarValidade(detalhe.validade)}
            </p>
            <p>
                <Package size={16} /> {detalhe.categoriaNome} · Lote {detalhe.lote} ·{' '}
                {detalhe.codigoUnico}
            </p>
            <p>
                Estoque {detalhe.quantidadeAtual} · Esperança{' '}
                {detalhe.esperancaAcumulada} · Incerteza {detalhe.incerteza}
            </p>
            <p>
                <UserRound size={16} />{' '}
                {detalhe.responsavelId ? 'Com responsável' : 'Sem responsável'}
            </p>
            <p>
                Nasceu em {formatarDataHora(detalhe.criadoEm)} com{' '}
                {detalhe.quantidadeRiscoNascimento} em risco,{' '}
                {formatarValor(detalhe.valorRiscoNascimento)}
            </p>
            {detalhe.encerramento && (
                <p className="alerta-encerramento">
                    <CheckCircle2 size={16} /> Encerrado por{' '}
                    {rotuloDesfecho(detalhe.encerramento.desfecho)} em{' '}
                    {formatarDataHora(detalhe.encerramento.encerradoEm)} · snapshot{' '}
                    {detalhe.encerramento.quantidadeRiscoSnapshot} em risco,{' '}
                    {formatarValor(detalhe.encerramento.valorRiscoSnapshot)}
                    {detalhe.encerramento.observacao
                        ? ` · ${detalhe.encerramento.observacao}`
                        : ''}
                </p>
            )}
        </article>
    );
}