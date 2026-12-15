import type { ReactNode } from 'react';
import BarraProgresso, { type VarianteProgresso } from './BarraProgresso';
import './CartaoIndicador.css';

interface CartaoIndicadorProps {
  titulo: string;
  quantidade: number;
  percentual: number;
  variante: Exclude<VarianteProgresso, 'primaria'>;
  icone: ReactNode;
  descricao?: string;
}

export default function CartaoIndicador({
  titulo,
  quantidade,
  percentual,
  variante,
  icone,
  descricao,
}: CartaoIndicadorProps) {
  return (
    <article className={`cartao-indicador cartao-indicador--${variante}`}>
      <div className="cartao-indicador-cabecalho">
        <span className="cartao-indicador-icone">{icone}</span>
        <span className="cartao-indicador-percentual">
          {percentual.toFixed(0)}%
        </span>
      </div>

      <p className="cartao-indicador-quantidade">{quantidade}</p>
      <h3 className="cartao-indicador-titulo">{titulo}</h3>
      {descricao && <p className="cartao-indicador-descricao">{descricao}</p>}

      <BarraProgresso
        percentual={percentual}
        variante={variante}
        rotulo={`${titulo}: ${percentual.toFixed(0)}%`}
      />
    </article>
  );
}