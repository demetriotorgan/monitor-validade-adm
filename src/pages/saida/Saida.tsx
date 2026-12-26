import { AlertTriangle, Barcode, CalendarDays, Package, Search, Store, Warehouse } from 'lucide-react';
import { useSaida } from './hooks/useSaida';
import { formatarDataCivil } from '../../utils/data';
import './Saida.css';

export function Saida() {
  const {
    codigo, setCodigo, lote,
    quantidade, setQuantidade, carregando, erro, sucesso,
    buscarLote, registrarSaida,
    confirmarDuplicidade
  } = useSaida();

  const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
  const venceHoje = lote?.validade === hoje;
  const vencido = lote ? lote.validade < hoje : false;

  return (
    <section className="saida">
      <header className="saida-cabecalho">
        <h1>Saída para área de venda</h1>
        <p>Bipe ou digite o código único do lote e informe a quantidade levada.</p>
      </header>

      <div className="saida-busca">
        <Search size={18} />
        <input
          className="formulario-input"
          placeholder="Código único, ex.: MV1-XXXXXXXX"
          value={codigo}
          autoFocus
          onChange={(e) => setCodigo(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') buscarLote(); }}
        />
        <button type="button" className="btn-submit" onClick={buscarLote} disabled={carregando}>
          Buscar lote
        </button>
      </div>

      {erro && <p className="mensagem mensagem--erro">{erro}</p>}
      {sucesso && <p className="mensagem mensagem--sucesso">{sucesso}</p>}
      {carregando && <p>Carregando...</p>}

      {lote && (
        <article className="saida-cartao">
          <h2>{lote.produtoNome}</h2>
          <p><Package size={18} /> Lote {lote.lote}</p>
          <p><CalendarDays size={18} /> Validade {formatarDataCivil(lote.validade)}</p>
          <p><Barcode size={18} /> {lote.codigoUnico}</p>
          <p><Warehouse size={18} /> Quantidade atual {lote.quantidadeAtual} {lote.unidadeSnapshot}</p>
          <p>
            <Store size={18} /> Esperança {lote.esperancaAcumulada} · Perda {lote.perdaAcumulada} · Incerteza {lote.incerteza}
          </p>

          {venceHoje && (
            <p className="mensagem mensagem--alerta">
              <AlertTriangle size={18} /> Este lote vence hoje. A saída é permitida, mas ele precisa vender hoje.
            </p>
          )}
          {vencido && (
            <p className="mensagem mensagem--erro">
              <AlertTriangle size={18} /> Lote vencido. Não sai para a área de venda, registre a perda.
            </p>
          )}

          <label className="formulario-campo">
            Quantidade levada ({lote.unidadeSnapshot})
            <input
              className="formulario-input"
              inputMode="decimal"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
            />
          </label>

          <button
            type="button"
            className="btn-submit"
            onClick={()=>registrarSaida()}
            disabled={carregando || vencido || !quantidade}
          >
            Registrar saída
          </button>
          {confirmarDuplicidade && (
            <button
              type="button"
              className="btn-submit"
              onClick={() => registrarSaida(true)}
              disabled={carregando}
            >
              Confirmar mesmo assim
            </button>
          )}
        </article>
      )}
    </section>
  );
}