import { CalendarDays, ClipboardCheck, Package } from 'lucide-react';
import { useContagensSugeridas } from './hooks/useContagensSugeridas';
import './Contagem.css';

function formatarValidade(validade: string) {
  const [ano, mes, dia] = validade.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function ContagensSugeridas() {
  const {
    sugeridas,
    carregando,
    erro,
    registrar,
    quantidades,
    tipos,
    motivos,
    confirmar,
    setQuantidades,
    setTipos,
    setMotivos,
    sucesso
  } = useContagensSugeridas();

  return (
    <div className="contagem-pagina">
      <h1>Contagens sugeridas</h1>
      <p>Lotes em alerta ou vencendo hoje, ordenados por valor em risco.</p>
      {carregando && <p>Carregando...</p>}
      {erro && <p className="contagem-alerta">{erro}</p>}
      {sucesso && <p className="contagem-sucesso">{sucesso}</p>}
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
            <label>
              Quantidade contada
              <input
                type="number"
                min="0"
                value={quantidades[sugerida.batchId] ?? ''}
                onChange={(e) => setQuantidades({ ...quantidades, [sugerida.batchId]: e.target.value })}
              />
            </label>
            <label>
              Tipo
              <select
                value={tipos[sugerida.batchId] ?? 'recomendada'}
                onChange={(e) => setTipos({ ...tipos, [sugerida.batchId]: e.target.value as 'recomendada' | 'intencional' })}
              >
                <option value="recomendada">Recomendada</option>
                <option value="intencional">Intencional</option>
              </select>
            </label>
            {(tipos[sugerida.batchId] ?? 'recomendada') === 'intencional' && (
              <label>
                Motivo
                <input
                  value={motivos[sugerida.batchId] ?? ''}
                  onChange={(e) => setMotivos({ ...motivos, [sugerida.batchId]: e.target.value })}
                />
              </label>
            )}
            <button type="button" onClick={() => registrar(sugerida)}>Registrar contagem</button>
            {confirmar === sugerida.batchId && (
              <button type="button" onClick={() => registrar(sugerida, true)}>Confirmar mesmo assim</button>
            )}
          </article>

        ))}
      </div>
    </div>
  );
}