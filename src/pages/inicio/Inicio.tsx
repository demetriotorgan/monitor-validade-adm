import './Inicio.css';
import {
  BellRing,
  CalendarClock,
  CheckCircle2,
  OctagonAlert,
} from 'lucide-react';
import CartaoIndicador from '../../components/dashboard/CartaoIndicador';
import { useAuth } from '../../contexts/AuthContext';
import { useLoja } from '../../contexts/LojaContext';
import CartaoAlerta from '../../components/dashboard/CartaoAlerta';
import CartaoAlertaEncerrado from '../../components/dashboard/CartaoAlertaEncerrado';
import { useDashboardAlertas } from './hooks/useDashboardAlertas';
import {
  detalhePrioritario,
  formatarDataEncerramento,
  formatarValor,
  rotuloDesfecho,
} from './utils/dashboardAlertas';
import { Link } from 'react-router-dom';

export default function Inicio() {
  const { usuario } = useAuth();
  const { lojaAtual } = useLoja();

  const { prioritarios, encerrados, carregando, erro } = useDashboardAlertas();

  return (
    <section className="dashboard">
      <div className="dashboard-cabecalho">
        <h2>Olá, {usuario?.nome}</h2>
        <p>
          {lojaAtual
            ? `Acompanhe as validades de ${lojaAtual.nome}.`
            : 'Nenhuma loja permitida para este usuário.'}
        </p>
      </div>

      <div className="dashboard-cartoes">
        <CartaoIndicador
          titulo="Encerrados"
          quantidade={0}
          percentual={0}
          variante="sucesso"
          icone={<CheckCircle2 size={20} />}
          descricao="Alertas encerrados"
        />
        <CartaoIndicador
          titulo="Em alerta"
          quantidade={0}
          percentual={0}
          variante="alerta"
          icone={<BellRing size={20} />}
          descricao="Dentro da antecedência"
        />
        <CartaoIndicador
          titulo="Vencem hoje"
          quantidade={0}
          percentual={0}
          variante="vence-hoje"
          icone={<CalendarClock size={20} />}
          descricao="Exigem ação hoje"
        />
        <CartaoIndicador
          titulo="Vencidos"
          quantidade={0}
          percentual={0}
          variante="vencido"
          icone={<OctagonAlert size={20} />}
          descricao="Fora da validade"
        />
      </div>
      {/* -------Lista de alertas------ */}
      <div className="dashboard-listas">
        <section className="dashboard-lista">
          <h3>Alertas prioritários</h3>
          {carregando && <p>Carregando...</p>}
          {erro && <p>{erro}</p>}
          {!carregando && prioritarios.length === 0 && <p>Nenhum alerta aberto agora.</p>}
          {prioritarios.map((alerta) => (
            <Link key={alerta._id} to={`/alertas/${alerta._id}`} className="inicio-alerta-link">
              <CartaoAlerta
              key={alerta._id}
              produto={alerta.produtoNome}
              detalhe={detalhePrioritario(alerta)}
              etapa={alerta.fase}
              valorEmRisco={formatarValor(alerta.valorRiscoAtual)}
            />
            </Link>
          ))}
        </section>

        <section className="dashboard-lista">
          <h3>Alertas encerrados</h3>
          {!carregando && encerrados.length === 0 && <p>Nenhum alerta encerrado ainda.</p>}
          {encerrados.map((alerta) => (
            <Link key={alerta._id} to={`/alertas/${alerta._id}`} className="inicio-alerta-link">
              <CartaoAlertaEncerrado
              key={alerta._id}
              produto={alerta.produtoNome}
              tipoEncerramento={rotuloDesfecho(alerta.encerramento?.desfecho)}
              dataEncerramento={formatarDataEncerramento(alerta.encerramento?.encerradoEm)}
            />
            </Link>
          ))}
        </section>
      </div>
    </section>
  );
}