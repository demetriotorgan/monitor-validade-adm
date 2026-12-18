import { AlertTriangle, FileSpreadsheet, Upload } from 'lucide-react';
import { useRecebimento } from './hooks/useRecebimento';
import './Recebimento.css';
import { RecebimentoManual } from './RecebimentoManual';

export function Recebimento() {
  const {
    lojaAtual,
    arquivo,
    setArquivo,
    processando,
    status,
    relatorio,
    erro,
    iniciarRecebimento,
  } = useRecebimento();

  if (!lojaAtual) {
    return (
      <section className="recebimento">
        <p>Selecione uma loja para receber mercadorias.</p>
      </section>
    );
  }

  const rejeitadas =
    relatorio?.linhas.filter((linha) => linha.resultado === 'rejeitado') ??
    [];

  return (
    <>
    <section className="recebimento">
      <header className="recebimento-cabecalho">
        <div>
          <h2>Recebimento de mercadorias</h2>
          <p>
            Envie a planilha Excel de lotes da loja {lojaAtual.nome}, no
            modelo codigoBarras;codigoBalancaPlu;lote;validade;quantidade;
            custoUnitario;valorLote.
          </p>
        </div>
      </header>

      <div className="recebimento-cartao">
        <label className="recebimento-arquivo">
          <FileSpreadsheet size={20} />
          <span>{arquivo ? arquivo.name : 'Selecionar planilha Excel'}</span>
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => setArquivo(e.target.files?.[0] ?? null)}
            disabled={processando}
          />
        </label>

        <button
          type="button"
          className="btn-submit recebimento-botao"
          onClick={iniciarRecebimento}
          disabled={!arquivo || processando}
        >
          <Upload size={18} />
          {processando ? 'Recebendo...' : 'Iniciar recebimento'}
        </button>

        {erro && <p className="mensagem mensagem--erro">{erro}</p>}

        {status && (
          <div className="recebimento-progresso">
            <div className="recebimento-progresso-cabecalho">
              <strong>
                {status.status === 'concluida'
                  ? 'Recebimento concluído'
                  : status.status === 'erro'
                    ? 'Recebimento com erro'
                    : 'Recebendo lotes'}
              </strong>
              <span>{status.percentual}%</span>
            </div>

            <div className="recebimento-barra">
              <div
                className="recebimento-barra-preenchimento"
                style={{ width: `${status.percentual}%` }}
              />
            </div>

            <div className="recebimento-contadores">
              <span>Linhas: {status.linhaAtual}/{status.totalLinhas}</span>
              <span>Aceitos: {status.aceitos}</span>
              <span>Rejeitados: {status.rejeitados}</span>
            </div>
          </div>
        )}

        {relatorio && rejeitadas.length > 0 && (
          <div className="recebimento-rejeitadas">
            <h3>
              <AlertTriangle size={18} />
              {rejeitadas.length}{' '}
              {rejeitadas.length === 1 ? 'linha rejeitada' : 'linhas rejeitadas'}
            </h3>
            <p>Corrija estas linhas na planilha e importe novamente.</p>
            <ul>
              {rejeitadas.map((linha) => (
                <li key={linha.linha}>
                  <strong>Linha {linha.linha}</strong>
                  {linha.motivo ? `: ${linha.motivo}` : ''}
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatorio && rejeitadas.length === 0 && (
          <p className="mensagem mensagem--sucesso">
            Nenhuma linha rejeitada. Lotes recebidos.
          </p>
        )}
      </div>      
    </section>
    <RecebimentoManual />
    </>
  );
}