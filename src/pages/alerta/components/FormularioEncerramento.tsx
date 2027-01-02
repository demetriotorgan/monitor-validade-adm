import { useState } from 'react';
import { rotuloDesfecho } from '../utils/alertaDetalhe';
import type { DesfechoAlerta } from '../../../types/alerta';

const DESFECHOS: { valor: DesfechoAlerta; rotulo: string }[] = [
    { valor: 'vendido-ou-esgotado', rotulo: 'Vendido ou esgotado' },
    { valor: 'perda', rotulo: 'Perda' },
    { valor: 'vencido', rotulo: 'Vencido' },
    { valor: 'recolhido-fornecedor', rotulo: 'Recolhido pelo fornecedor' },
    { valor: 'outro', rotulo: 'Outro' },
];

interface FormularioEncerramentoProps {
    enviando: boolean;
    onEncerrar: (
        desfecho: DesfechoAlerta,
        observacao?: string,
    ) => Promise<boolean>;
}

export function FormularioEncerramento({
    enviando,
    onEncerrar,
}: FormularioEncerramentoProps) {
    const [desfecho, setDesfecho] =
        useState<DesfechoAlerta>('vendido-ou-esgotado');
    const [observacao, setObservacao] = useState('');
    const [confirmando, setConfirmando] = useState(false);

    async function enviar() {
        const ok = await onEncerrar(desfecho, observacao.trim() || undefined);
        if (ok) setConfirmando(false);
    }

    return (
        <>
            <h2 className="alerta-subtitulo">Encerrar alerta</h2>
            <article className="alerta-cartao alerta-formulario">
                <label>
                    Desfecho
                    <select
                        value={desfecho}
                        onChange={(e) => setDesfecho(e.target.value as DesfechoAlerta)}
                    >
                        {DESFECHOS.map((item) => (
                            <option key={item.valor} value={item.valor}>
                                {item.rotulo}
                            </option>
                        ))}
                    </select>
                </label>
                <label>
                    Observação{desfecho === 'outro' ? ' (obrigatória)' : ''}
                    <textarea
                        value={observacao}
                        onChange={(e) => setObservacao(e.target.value)}
                    />
                </label>
                {!confirmando ? (
                    <button type="button" onClick={() => setConfirmando(true)}>
                        Encerrar alerta
                    </button>
                ) : (
                    <div className="alerta-confirmacao">
                        <p>
                            Encerrar como {rotuloDesfecho(desfecho)}? O encerramento é
                            manual e não reabre; se o risco continuar, nasce um alerta
                            novo ligado a este.
                        </p>
                        <button type="button" onClick={enviar} disabled={enviando}>
                            Confirmar encerramento
                        </button>
                        <button type="button" onClick={() => setConfirmando(false)}>
                            Cancelar
                        </button>
                    </div>
                )}
            </article>
        </>
    );
}