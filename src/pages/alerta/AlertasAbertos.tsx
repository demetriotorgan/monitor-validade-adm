import { BellRing, CalendarDays, CheckCircle2, Package, TriangleAlert, UserRound } from 'lucide-react';
import { useAlertasAbertos } from './hooks/useAlertasAbertos';
import { formatarDataEncerramento, rotuloDesfecho } from '../inicio/utils/dashboardAlertas';
import './Alerta.css';
import { ProgressoAlerta } from '../../components/alerta/ProgressoAlerta';
import { Link } from 'react-router-dom';

function formatarValidade(validade: string) {
  const [ano, mes, dia] = validade.split('-');
  return `${dia}/${mes}/${ano}`;
}

function rotuloFase(fase: string) {
  if (fase === 'emitido') return 'Emitido';
  if (fase === 'em-acao') return 'Em ação';
  return 'Encerrado';
}

export function AlertasAbertos() {
  const { alertas, encerrados, carregando, erro } = useAlertasAbertos();

  return (
    <div className="alerta-pagina">
      <h1>Alertas</h1>
      <p>Tarefas de validade ordenadas por valor em risco.</p>
      {carregando && <p>Carregando...</p>}
      {erro && <p className="alerta-erro">{erro}</p>}
      {!carregando && alertas.length === 0 && <p>Nenhum alerta aberto agora.</p>}
      <div className="alerta-lista">
        {alertas.map((alerta) => (
          <Link key={alerta._id} to={`/alertas/${alerta._id}`} className="alerta-cartao-link">
            <article className="alerta-cartao">
              <h2>{alerta.produtoNome}</h2>
              <ProgressoAlerta fase={alerta.fase} />
              <p>
                <TriangleAlert size={16} /> Valor em risco R$ {alerta.valorRiscoAtual.toFixed(2).replace('.', ',')}
                {' '}· {alerta.quantidadeRiscoAtual} em risco · {alerta.diasRestantesAtual} dias restantes
              </p>
              <p><CalendarDays size={16} /> Validade {formatarValidade(alerta.validade)}</p>
              <p><Package size={16} /> {alerta.categoriaNome} · Lote {alerta.lote} · {alerta.codigoUnico}</p>
              <p>
                Estoque {alerta.quantidadeAtual} · Esperança {alerta.esperancaAcumulada} · Incerteza {alerta.incerteza}
              </p>
              <p><BellRing size={16} /> {rotuloFase(alerta.fase)}</p>
              <p>
                <UserRound size={16} /> {alerta.responsavelId ? 'Com responsável' : 'Sem responsável'}
              </p>
            </article>
          </Link>
        ))}
      </div>

      <h2 className="alerta-subtitulo">Encerrados</h2>
      {!carregando && encerrados.length === 0 && <p>Nenhum alerta encerrado ainda.</p>}
      <div className="alerta-lista">
        {encerrados.map((alerta) => (
          <Link key={alerta._id} to={`/alertas/${alerta._id}`} className="alerta-cartao-link">
            <article className="alerta-cartao">
              <h2>{alerta.produtoNome}</h2>
              <ProgressoAlerta fase={alerta.fase} />
              <p>
                <CheckCircle2 size={16} /> {rotuloDesfecho(alerta.encerramento?.desfecho)}
                {' '}· {formatarDataEncerramento(alerta.encerramento?.encerradoEm)}
              </p>
              <p><CalendarDays size={16} /> Validade {formatarValidade(alerta.validade)}</p>
              <p><Package size={16} /> {alerta.categoriaNome} · Lote {alerta.lote} · {alerta.codigoUnico}</p>
              <p>
                Snapshot do encerramento: {alerta.encerramento?.quantidadeRiscoSnapshot} em risco
                {' '}· R$ {alerta.encerramento?.valorRiscoSnapshot.toFixed(2).replace('.', ',')}
              </p>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}