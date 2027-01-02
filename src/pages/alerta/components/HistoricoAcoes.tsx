import { History, Inbox } from 'lucide-react';
import {
    formatarDataHora,
    formatarValor,
    rotuloAcao,
} from '../utils/alertaDetalhe';
import type { AcaoAlerta } from '../../../types/alerta';

function ItemAcao({ acao }: { acao: AcaoAlerta }) {
    return (
        <article className="alerta-cartao">
            <p>
                <strong>{rotuloAcao(acao.tipo)}</strong> ·{' '}
                {formatarDataHora(acao.criadoEm)}
            </p>
            {acao.quantidadeAfetada !== undefined && (
                <p>Quantidade afetada: {acao.quantidadeAfetada}</p>
            )}
            {acao.precoAntes !== undefined && acao.precoDepois !== undefined && (
                <p>
                    Preço de {formatarValor(acao.precoAntes)} para{' '}
                    {formatarValor(acao.precoDepois)}
                </p>
            )}
            {acao.observacao && <p>{acao.observacao}</p>}
        </article>
    );
}

export function HistoricoAcoes({ acoes }: { acoes: AcaoAlerta[] }) {
    return (
        <>
            <h2 className="alerta-subtitulo">
                <History size={18} /> Histórico de ações
            </h2>
            {acoes.length === 0 && (
                <article className="alerta-cartao alerta-vazio">
                    <Inbox size={20} />
                    <p>Nenhuma ação registrada ainda. A primeira ação move o alerta para Em ação.</p>
                </article>
            )}
            <div className="alerta-lista">
                {[...acoes].reverse().map((acao) => (
                    <ItemAcao key={acao._id} acao={acao} />
                ))}
            </div>
        </>
    );
}