import { useState } from 'react';
import { ClipboardCheck, PackageX } from 'lucide-react';

interface FormularioContagemProps {
    enviando: boolean;
    onRegistrar: (quantidadeContada: number) => Promise<boolean>;
}

export function FormularioContagem({ enviando, onRegistrar }: FormularioContagemProps) {
    const [quantidade, setQuantidade] = useState('');

    async function enviar() {
        const ok = await onRegistrar(Number(quantidade.replace(',', '.')));
        if (ok) setQuantidade('');
    }

    return (
        <>
            <h2 className="alerta-subtitulo">
                <ClipboardCheck size={18} /> Registrar contagem
            </h2>
            <article className="alerta-cartao alerta-formulario">
                <p>Contagem do lote deste alerta, pelo fluxo da contagem dirigida.</p>
                <label>
                    Quantidade contada na área de venda
                    <input
                        type="number"
                        min="0"
                        value={quantidade}
                        onChange={(e) => setQuantidade(e.target.value)}
                    />
                </label>
                <button type="button" onClick={enviar} disabled={enviando || quantidade === ''}>
                    Registrar contagem
                </button>
            </article>
        </>
    );
}

interface FormularioPerdaProps {
    enviando: boolean;
    onRegistrar: (quantidade: number, motivo: string) => Promise<boolean>;
}

export function FormularioPerda({ enviando, onRegistrar }: FormularioPerdaProps) {
    const [quantidade, setQuantidade] = useState('');
    const [motivo, setMotivo] = useState('');

    async function enviar() {
        const ok = await onRegistrar(Number(quantidade.replace(',', '.')), motivo.trim());
        if (ok) {
            setQuantidade('');
            setMotivo('');
        }
    }

    return (
        <>
            <h2 className="alerta-subtitulo">
                <PackageX size={18} /> Registrar perda
            </h2>
            <article className="alerta-cartao alerta-formulario">
                <p>Perda do lote deste alerta, pelo fluxo de perda rastreada.</p>
                <label>
                    Quantidade perdida
                    <input
                        type="number"
                        min="0"
                        value={quantidade}
                        onChange={(e) => setQuantidade(e.target.value)}
                    />
                </label>
                <label>
                    Motivo
                    <input
                        type="text"
                        value={motivo}
                        onChange={(e) => setMotivo(e.target.value)}
                    />
                </label>
                <button
                    type="button"
                    onClick={enviar}
                    disabled={enviando || quantidade === '' || !motivo.trim()}
                >
                    Registrar perda
                </button>
            </article>
        </>
    );
}