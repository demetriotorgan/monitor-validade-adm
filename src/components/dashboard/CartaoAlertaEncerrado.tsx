import { CheckCircle2 } from 'lucide-react';
import './CartaoAlertaEncerrado.css';

interface CartaoAlertaEncerradoProps {
  produto: string;
  dataEncerramento: string;
  tipoEncerramento: string;
}

export default function CartaoAlertaEncerrado({
  produto,
  dataEncerramento,
  tipoEncerramento,
}: CartaoAlertaEncerradoProps) {
  return (
    <article className="cartao-alerta-encerrado">
      <span className="cartao-alerta-encerrado-icone">
        <CheckCircle2 size={20} />
      </span>

      <div>
        <h4>{produto}</h4>
        <p>
          {tipoEncerramento} · {dataEncerramento}
        </p>
      </div>
    </article>
  );
}