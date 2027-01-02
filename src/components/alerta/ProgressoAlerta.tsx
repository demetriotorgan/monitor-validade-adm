import { CheckCircle2, Send, Wrench, type LucideIcon } from 'lucide-react';
import BarraProgresso from '../dashboard/BarraProgresso';
import type { FaseAlerta } from '../../types/alerta';
import './ProgressoAlerta.css';

const ETAPAS: { valor: FaseAlerta; rotulo: string; icone: LucideIcon }[] = [
  { valor: 'emitido', rotulo: 'Emitido', icone: Send },
  { valor: 'em-acao', rotulo: 'Em ação', icone: Wrench },
  { valor: 'encerrado', rotulo: 'Encerrado', icone: CheckCircle2 },
];

export function ProgressoAlerta({ fase }: { fase: FaseAlerta }) {
  const indice = ETAPAS.findIndex((etapa) => etapa.valor === fase);
  const percentual = indice === 0 ? 8 : (indice / (ETAPAS.length - 1)) * 100;

  return (
    <div className="alerta-progresso">
      <BarraProgresso
        percentual={percentual}
        variante="alerta"
        rotulo={`Ciclo de vida do alerta: ${ETAPAS[indice].rotulo}`}
      />
      <ol className="alerta-etapas">
        {ETAPAS.map((etapa, posicao) => {
          const Icone = etapa.icone;
          return (
            <li
              key={etapa.valor}
              className={posicao <= indice ? 'alerta-etapa alerta-etapa--alcancada' : 'alerta-etapa'}
            >
              <Icone size={14} /> {etapa.rotulo}
            </li>
          );
        })}
      </ol>
    </div>
  );
}