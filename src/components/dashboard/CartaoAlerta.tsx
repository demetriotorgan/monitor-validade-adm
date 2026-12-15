import BarraProgresso from './BarraProgresso';
import './CartaoAlerta.css';

export type EtapaAlerta = 'emitido' | 'recebido' | 'em-acao' | 'encerrado';

const ETAPAS: { valor: EtapaAlerta; rotulo: string }[] = [
  { valor: 'emitido', rotulo: 'Emitido' },
  { valor: 'recebido', rotulo: 'Recebido' },
  { valor: 'em-acao', rotulo: 'Em ação' },
  { valor: 'encerrado', rotulo: 'Encerrado' },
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
        variante={etapa === 'encerrado' ? 'sucesso' : 'primaria'}
        rotulo={`Ciclo de vida do alerta: ${ETAPAS[indiceEtapa].rotulo}`}
      />

      <ol className="cartao-alerta-etapas">
        {ETAPAS.map((item, indice) => (
          <li
            key={item.valor}
            className={
              indice <= indiceEtapa
                ? 'cartao-alerta-etapa cartao-alerta-etapa--alcancada'
                : 'cartao-alerta-etapa'
            }
          >
            {item.rotulo}
          </li>
        ))}
      </ol>
    </article>
  );
}