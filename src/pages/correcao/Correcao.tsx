import { ArrowRightLeft, Barcode, CalendarDays, Clock, Package, RotateCcw, Scale, Search, Store, Warehouse } from 'lucide-react';
import { useCorrecao } from './hooks/useCorrecao';
import { formatarDataCivil } from '../../utils/data';
import './Correcao.css';

export function Correcao() {
  const {
    codigo, setCodigo, lote, movimentos,
    motivoEstorno, setMotivoEstorno,
    quantidadeAjuste, setQuantidadeAjuste, sinalAjuste, setSinalAjuste,
    motivoAjuste, setMotivoAjuste,
    carregando, erro, sucesso, buscar, estornar, ajustar,
  } = useCorrecao();

  const estornados = new Set(
    movimentos.filter((m) => m.tipo === 'estorno' && m.movimentoOriginalId).map((m) => m.movimentoOriginalId),
  );

  return (
    <section className="correcao">
      <header className="correcao-cabecalho">
        <h1>Estorno e ajuste</h1>
        <p>Bipe ou digite o código único do lote para ver os movimentos e corrigir.</p>
      </header>

      <div className="correcao-busca">
        <Search size={18} />
        <input
          className="formulario-input"
          placeholder="Código único, ex.: MV1-XXXXXXXX"
          value={codigo}
          autoFocus
          onChange={(e) => setCodigo(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') buscar(); }}
        />
        <button type="button" className="btn-submit" onClick={buscar} disabled={carregando}>
          Buscar lote
        </button>
      </div>

      {erro && <p className="mensagem mensagem--erro">{erro}</p>}
      {sucesso && <p className="mensagem mensagem--sucesso">{sucesso}</p>}
      {carregando && <p>Carregando...</p>}

      {lote && (
        <article className="correcao-cartao">
          <h2>{lote.produtoNome}</h2>
          <p><Package size={18} /> Lote {lote.lote}</p>
          <p><CalendarDays size={18} /> Validade {formatarDataCivil(lote.validade)}</p>
          <p><Barcode size={18} /> {lote.codigoUnico}</p>
          <p><Warehouse size={18} /> Quantidade atual {lote.quantidadeAtual} {lote.unidadeSnapshot}</p>
          <p>
            <Store size={18} /> Esperança {lote.esperancaAcumulada} · Perda {lote.perdaAcumulada} · Incerteza {lote.incerteza}
          </p>
        </article>
      )}

      {lote && (
        <div className="correcao-bloco">
          <h2>Movimentos</h2>
          <label className="formulario-campo">
            Motivo do estorno
            <input
              className="formulario-input"
              placeholder="Ex.: saída registrada por engano"
              value={motivoEstorno}
              onChange={(e) => setMotivoEstorno(e.target.value)}
            />
          </label>
          {movimentos.length === 0 && <p>Nenhum movimento registrado.</p>}
          {movimentos.map((movimento) => (
            <div key={movimento._id} className="correcao-movimento">
              <span className="correcao-movimento-texto">
                {movimento.tipo === 'saida' && (
                  <>
                    <span className="correcao-bullet correcao-bullet--saida" />
                    <ArrowRightLeft size={16} />
                  </>
                )}
                {movimento.tipo === 'estorno' && (
                  <>
                    <span className="correcao-bullet correcao-bullet--estorno" />
                    <RotateCcw size={16} />
                  </>
                )}
                {movimento.tipo === 'ajuste' && (
                  <>
                    <span className="correcao-bullet correcao-bullet--ajuste" />
                    <Scale size={16} />
                  </>
                )}
                <strong>{movimento.tipo}</strong>
                <span>{movimento.sinal === 'mais' ? '+' : '−'}{movimento.quantidade} {lote.unidadeSnapshot}</span>
                {movimento.motivo && <span>· {movimento.motivo}</span>}
                <span className="correcao-movimento-data">
                  <Clock size={14} /> {new Date(movimento.criadoEm).toLocaleString('pt-BR')}
                </span>
              </span>
              {movimento.tipo !== 'estorno' && !estornados.has(movimento._id) && (
                <button
                  type="button"
                  className="btn-submit"
                  onClick={() => estornar(movimento._id)}
                  disabled={carregando}
                >
                  <RotateCcw size={16} /> Estornar
                </button>
              )}
              {estornados.has(movimento._id) && <span>estornado</span>}
            </div>
          ))}
        </div>
      )}

      {lote && (
        <div className="correcao-bloco">
          <h2>Ajuste de estoque</h2>
          <label className="formulario-campo">
            Sinal
            <select
              className="formulario-input"
              value={sinalAjuste}
              onChange={(e) => setSinalAjuste(e.target.value as 'mais' | 'menos')}
            >
              <option value="menos">Para menos, falta no estoque</option>
              <option value="mais">Para mais, sobra no estoque</option>
            </select>
          </label>
          <label className="formulario-campo">
            Quantidade do ajuste ({lote.unidadeSnapshot})
            <input
              className="formulario-input"
              inputMode="decimal"
              value={quantidadeAjuste}
              onChange={(e) => setQuantidadeAjuste(e.target.value)}
            />
          </label>
          <label className="formulario-campo">
            Motivo do ajuste
            <input
              className="formulario-input"
              placeholder="Ex.: contagem física divergiu do sistema"
              value={motivoAjuste}
              onChange={(e) => setMotivoAjuste(e.target.value)}
            />
          </label>
          <button
            type="button"
            className="btn-submit"
            onClick={ajustar}
            disabled={carregando || !quantidadeAjuste || !motivoAjuste.trim()}
          >
            <Scale size={16} /> Registrar ajuste
          </button>
        </div>
      )}
    </section>
  );
}