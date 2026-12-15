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
      {/* -------Lista de alertas------ */}
      <div className="dashboard-listas">
        <section className="dashboard-lista">
          <h3>Alertas prioritários</h3>

          {/* Exemplos temporários para validar a composição visual.
        Remover quando a API entregar os alertas reais. */}
          <CartaoAlerta
            produto="Queijo Mussarela Fatiado 500g"
            detalhe="Lote 1290 · vence em 2 dias"
            etapa="em-acao"
            valorEmRisco="R$ 1.240,00"
          />
          <CartaoAlerta
            produto="Presunto Cozido Fatiado 400g"
            detalhe="Lote 087 · vence hoje"
            etapa="recebido"
            valorEmRisco="R$ 860,00"
          />
          <CartaoAlerta
            produto="Iogurte Natural 170g"
            detalhe="Lote 452 · vence em 5 dias"
            etapa="emitido"
            valorEmRisco="R$ 320,00"
          />
        </section>

        <section className="dashboard-lista">
          <h3>Alertas encerrados</h3>

          {/* Exemplos temporários para validar a composição visual. */}
          <CartaoAlertaEncerrado
            produto="Leite Integral 1L"
            tipoEncerramento="Vendido"
            dataEncerramento="15/12/2026"
          />
          <CartaoAlertaEncerrado
            produto="Requeijão Cremoso 200g"
            tipoEncerramento="Retirado da gôndola"
            dataEncerramento="14/12/2026"
          />
          <CartaoAlertaEncerrado
            produto="Manteiga com Sal 200g"
            tipoEncerramento="Descartado"
            dataEncerramento="14/12/2026"
          />
        </section>
      </div>
    </section>


  );
}