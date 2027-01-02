import './CartaoAlerta.css';
import { ProgressoAlerta } from '../alerta/ProgressoAlerta';
import type { FaseAlerta } from '../../types/alerta';

interface CartaoAlertaProps {
    produto: string;
    detalhe: string;
    etapa: FaseAlerta;
    valorEmRisco?: string;
}

export default function CartaoAlerta({
    produto,
    detalhe,
    etapa,
    valorEmRisco,
}: CartaoAlertaProps) {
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

            <ProgressoAlerta fase={etapa} />
        </article>
    );
}