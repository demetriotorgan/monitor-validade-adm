import {
  BellRing,
  CalendarClock,
  CheckCircle2,
  OctagonAlert,
} from 'lucide-react';
import CartaoIndicador from '../components/dashboard/CartaoIndicador';
import { useAuth } from '../contexts/AuthContext';
import { useLoja } from '../contexts/LojaContext';
import './Inicio.css';

export default function Inicio() {
  const { usuario } = useAuth();
  const { lojaAtual } = useLoja();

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
    </section>
  );
}