import { Barcode, Package, Search, Trash2 } from 'lucide-react';
import { usePerda } from './hooks/usePerda';
import { formatarDataCivil } from '../../utils/data';
import './Perda.css';

export function Perda() {
  const {
    codigo, setCodigo, lotes, codigoUnico, setCodigoUnico,
    quantidade, setQuantidade, valorUnitario, setValorUnitario,
    motivo, setMotivo, naoIdentificado, setNaoIdentificado,
    carregando, erro, sucesso, buscarLotes, registrarPerda,
  } = usePerda();

  return (
    <section className="perda">
      <header className="perda-cabecalho">
        <h1>Registrar perda</h1>
        <p>Bipe ou digite o código de barras ou PLU, escolha o lote quando souber, informe quantidade e motivo.</p>
      </header>

      <label className="formulario-campo">
        <input
          type="checkbox"
          checked={naoIdentificado}
          onChange={(e) => setNaoIdentificado(e.target.checked)}
        />
        Produto não identificado
      </label>

      {!naoIdentificado && (
        <div className="perda-busca">
          <Search size={18} />
          <input
            className="formulario-input"
            placeholder="Código de barras ou PLU"
            value={codigo}
            autoFocus
            onChange={(e) => setCodigo(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') buscarLotes(); }}
          />
          <button type="button" className="btn-submit" onClick={buscarLotes} disabled={carregando}>
            Buscar lotes
          </button>
        </div>
      )}

      {erro && <p className="mensagem mensagem--erro">{erro}</p>}
      {sucesso && <p className="mensagem mensagem--sucesso">{sucesso}</p>}
      {carregando && <p>Carregando...</p>}

      {!naoIdentificado && lotes.length > 0 && (
        <div className="perda-lotes">
          <label className="formulario-campo">
            <input
              type="radio"
              name="lote"
              checked={codigoUnico === ''}
              onChange={() => setCodigoUnico('')}
            />
            Não sei o lote, perda não rastreada
          </label>
          {lotes.map((lote) => (
            <label key={lote._id} className="formulario-campo">
              <input
                type="radio"
                name="lote"
                checked={codigoUnico === lote.codigoUnico}
                onChange={() => setCodigoUnico(lote.codigoUnico)}
              />
              <Package size={16} /> {lote.produtoNome} · Lote {lote.lote} · Validade {formatarDataCivil(lote.validade)}
              <Barcode size={16} /> {lote.codigoUnico}
            </label>
          ))}
        </div>
      )}

      <label className="formulario-campo">
        Quantidade perdida
        <input
          className="formulario-input"
          inputMode="decimal"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
        />
      </label>

      {!codigoUnico && (
        <label className="formulario-campo">
          Valor unitário manual
          <input
            className="formulario-input"
            inputMode="decimal"
            value={valorUnitario}
            onChange={(e) => setValorUnitario(e.target.value)}
          />
        </label>
      )}

      <label className="formulario-campo">
        Motivo
        <input
          className="formulario-input"
          placeholder="Ex.: avaria na área de venda"
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
        />
      </label>

      <button
        type="button"
        className="btn-submit"
        onClick={registrarPerda}
        disabled={carregando || !quantidade || !motivo.trim()}
      >
        <Trash2 size={16} /> Registrar perda
      </button>
    </section>
  );
}