import { CalendarDays, ClipboardCheck, Package } from 'lucide-react';
import { useContagensSugeridas } from './hooks/useContagensSugeridas';
import './Contagem.css';

function formatarValidade(validade: string) {
  const [ano, mes, dia] = validade.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function ContagensSugeridas() {
  const { sugeridas, carregando, erro } = useContagensSugeridas();

  return (
    <div className="contagem-pagina">
      <h1>Contagens sugeridas</h1>
      <p>Lotes em alerta ou vencendo hoje, ordenados por valor em risco.</p>
      {carregando && <p>Carregando...</p>}
      {erro && <p className="erro">{erro}</p>}
      {!carregando && sugeridas.length === 0 && <p>Nenhuma contagem sugerida agora.</p>}
      <div className="contagem-lista">
        {sugeridas.map((sugerida) => (
          <article key={sugerida.batchId} className="contagem-cartao">
            <h2>{sugerida.produtoNome}</h2>
            <p><CalendarDays size={16} /> Validade {formatarValidade(sugerida.validade)}</p>
            <p><Package size={16} /> {sugerida.categoriaNome} · Lote {sugerida.lote}</p>
            <p>
              <ClipboardCheck size={16} /> {sugerida.status === 'aberta' ? 'Em aberto' : 'Realizada'} ·
              {' '}valor em risco R$ {sugerida.valorEmRisco.toFixed(2).replace('.', ',')}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}