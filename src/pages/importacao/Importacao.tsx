import { AlertTriangle, FileSpreadsheet, Upload } from 'lucide-react';
import { useImportacao } from './hooks/useImportacao';
import './Importacao.css';

export function Importacao() {
  const {
    lojaAtual,
    arquivo,
    setArquivo,
    importando,
    status,
    relatorio,
    erro,
    iniciarImportacao,
  } = useImportacao();

  if (!lojaAtual) {
    return (
      <section className="importacao">
        <p>Selecione uma loja para importar produtos.</p>
      </section>
    );
  }

  const rejeitadas =
    relatorio?.linhas.filter((linha) => linha.resultado === 'rejeitado') ??
    [];

  return (
    <section className="importacao">
      <header className="importacao-cabecalho">
        <div>
          <h2>Importação de produtos</h2>
          <p>
            Envie a planilha Excel do cadastro-base da loja {lojaAtual.nome}.
          </p>
        </div>
      </header>

      <div className="importacao-cartao">
        <label className="importacao-arquivo">
          <FileSpreadsheet size={20} />
          <span>{arquivo ? arquivo.name : 'Selecionar planilha Excel'}</span>
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => setArquivo(e.target.files?.[0] ?? null)}
            disabled={importando}
          />
        </label>

        <button
          type="button"
          className="btn-submit importacao-botao"
          onClick={iniciarImportacao}
          disabled={!arquivo || importando}
        >
          <Upload size={18} />
          {importando ? 'Importando...' : 'Iniciar importação'}
        </button>

        {erro && <p className="mensagem mensagem--erro">{erro}</p>}

        {status && (
          <div className="importacao-progresso">
            <div className="importacao-progresso-cabecalho">
              <strong>
                {status.status === 'concluida'
                  ? 'Importação concluída'
                  : status.status === 'erro'
                    ? 'Importação com erro'
                    : 'Importando produtos'}
              </strong>
              <span>{status.percentual}%</span>
            </div>

            <div className="importacao-barra">
              <div
                className="importacao-barra-preenchimento"
                style={{ width: `${status.percentual}%` }}
              />
            </div>

            <div className="importacao-contadores">
              <span>Linhas: {status.linhaAtual}/{status.totalLinhas}</span>
              <span>Criados: {status.criados}</span>
              <span>Já existentes: {status.jaExistentes}</span>
              <span>Rejeitados: {status.rejeitados}</span>
            </div>
          </div>
        )}

        {relatorio && rejeitadas.length > 0 && (
          <div className="importacao-rejeitadas">
            <h3>
              <AlertTriangle size={18} />
              {rejeitadas.length}{' '}
              {rejeitadas.length === 1 ? 'linha rejeitada' : 'linhas rejeitadas'}
            </h3>
            <p>Corrija estas linhas na planilha e importe novamente.</p>
            <ul>
              {rejeitadas.map((linha) => (
                <li key={`${linha.linha}-${linha.nome ?? ''}`}>
                  <strong>Linha {linha.linha}</strong>
                  {linha.nome ? ` — ${linha.nome}` : ''}
                  {linha.motivo ? `: ${linha.motivo}` : ''}
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatorio && rejeitadas.length === 0 && (
          <p className="mensagem mensagem--sucesso">
            Nenhuma linha rejeitada.
          </p>
        )}
      </div>
    </section>
  );
}