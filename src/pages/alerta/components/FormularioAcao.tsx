import { useState } from 'react';
import type { TipoAcaoAlerta } from '../../../types/alerta';
import type { NovaAcaoAlerta } from '../hooks/useAlertaDetalhe';

export const TIPOS_ACAO: { valor: TipoAcaoAlerta; rotulo: string }[] = [
    { valor: 'assumiu', rotulo: 'Assumir a tarefa' },
    { valor: 'remarcacao', rotulo: 'Remarcação' },
    { valor: 'exposicao', rotulo: 'Exposição em destaque' },
    { valor: 'observacao', rotulo: 'Observação' },
];

interface FormularioAcaoProps {
    tiposDisponiveis: { valor: TipoAcaoAlerta; rotulo: string }[];
    enviando: boolean;
    onRegistrar: (acao: NovaAcaoAlerta) => Promise<boolean>;
}

export function FormularioAcao({
    tiposDisponiveis,
    enviando,
    onRegistrar,
}: FormularioAcaoProps) {
    const [tipoAcao, setTipoAcao] = useState<TipoAcaoAlerta>('observacao');
    const [quantidadeAfetada, setQuantidadeAfetada] = useState('');
    const [precoAntes, setPrecoAntes] = useState('');
    const [precoDepois, setPrecoDepois] = useState('');
    const [observacao, setObservacao] = useState('');

    async function enviar() {
        const ok = await onRegistrar({
            tipo: tipoAcao,
            quantidadeAfetada: quantidadeAfetada
                ? Number(quantidadeAfetada.replace(',', '.'))
                : undefined,
            precoAntes: precoAntes
                ? Number(precoAntes.replace(',', '.'))
                : undefined,
            precoDepois: precoDepois
                ? Number(precoDepois.replace(',', '.'))
                : undefined,
            observacao: observacao.trim() || undefined,
        });
        if (ok) {
            setQuantidadeAfetada('');
            setPrecoAntes('');
            setPrecoDepois('');
            setObservacao('');
        }
    }

    return (
        <>
            <h2 className="alerta-subtitulo">Registrar ação</h2>
            <article className="alerta-cartao alerta-formulario">
                <label>
                    Tipo de ação
                    <select
                        value={tipoAcao}
                        onChange={(e) => setTipoAcao(e.target.value as TipoAcaoAlerta)}
                    >
                        {tiposDisponiveis.map((tipo) => (
                            <option key={tipo.valor} value={tipo.valor}>
                                {tipo.rotulo}
                            </option>
                        ))}
                    </select>
                </label>
                {tipoAcao === 'remarcacao' && (
                    <>
                        <label>
                            Quantidade afetada
                            <input
                                inputMode="decimal"
                                value={quantidadeAfetada}
                                onChange={(e) => setQuantidadeAfetada(e.target.value)}
                            />
                        </label>
                        <label>
                            Preço antes
                            <input
                                inputMode="decimal"
                                value={precoAntes}
                                onChange={(e) => setPrecoAntes(e.target.value)}
                            />
                        </label>
                        <label>
                            Preço depois
                            <input
                                inputMode="decimal"
                                value={precoDepois}
                                onChange={(e) => setPrecoDepois(e.target.value)}
                            />
                        </label>
                    </>
                )}
                <label>
                    Observação{tipoAcao === 'observacao' ? ' (obrigatória)' : ''}
                    <textarea
                        value={observacao}
                        onChange={(e) => setObservacao(e.target.value)}
                    />
                </label>
                <button type="button" onClick={enviar} disabled={enviando}>
                    Registrar ação
                </button>
            </article>
        </>
    );
}