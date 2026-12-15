import BarraProgresso from './BarraProgresso';
import './CartaoAlerta.css';
import {
    CheckCircle2,
    Eye,
    Send,
    Wrench,
    type LucideIcon,
} from 'lucide-react';


export type EtapaAlerta = 'emitido' | 'recebido' | 'em-acao' | 'encerrado';

const ETAPAS: { valor: EtapaAlerta; rotulo: string; icone: LucideIcon }[] = [
    { valor: 'emitido', rotulo: 'Emitido', icone: Send },
    { valor: 'recebido', rotulo: 'Recebido', icone: Eye },
    { valor: 'em-acao', rotulo: 'Em ação', icone: Wrench },
    { valor: 'encerrado', rotulo: 'Encerrado', icone: CheckCircle2 },
];

interface CartaoAlertaProps {
    produto: string;
    detalhe: string;
    etapa: EtapaAlerta;
    valorEmRisco?: string;
}

export default function CartaoAlerta({
    produto,
    detalhe,
    etapa,
    valorEmRisco,
}: CartaoAlertaProps) {
    const indiceEtapa = ETAPAS.findIndex((item) => item.valor === etapa);
    const percentual = ((indiceEtapa + 1) / ETAPAS.length) * 100;

    return (
        <article className="cartao-alerta">
            <div className="cartao-alerta-cabecalho">
                <div>
                    <h4>{produto}</h4>
                    <p>{detalhe}</p>
                </div>
                {valorEmRisco && (
                    <span className="cartao-alerta-valor">{valorEmRisco}</span>
                )}
            </div>

            <BarraProgresso
                percentual={percentual}
                variante="alerta"
                rotulo={`Ciclo de vida do alerta: ${ETAPAS[indiceEtapa].rotulo}`}
            />

            <ol className="cartao-alerta-etapas">
                {ETAPAS.map((item, indice) => {
                    const Icone = item.icone;

                    return (
                        <li
                            key={item.valor}
                            className={
                                indice <= indiceEtapa
                                    ? 'cartao-alerta-etapa cartao-alerta-etapa--alcancada'
                                    : 'cartao-alerta-etapa'
                            }
                        >
                            <Icone size={14} />
                            {item.rotulo}
                        </li>
                    );
                })}
            </ol>
        </article>
    );
}