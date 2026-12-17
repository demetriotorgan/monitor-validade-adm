import { ChevronLeft, ChevronRight, Package, Search, X } from 'lucide-react';
import { useProdutos } from './hooks/useProdutos';
import './Produtos.css';

export default function Produtos() {
  const {
    lojaAtual,
    carregandoLojas,
    produtos,
    paginacao,
    carregando,
    erro,
    busca,
    setBusca,
    limparBusca,
    paginaAnterior,
    proximaPagina,
    trocarLimite,
  } = useProdutos();

  if (carregandoLojas) {
    return <p>Carregando produtos...</p>;
  }

  if (!lojaAtual) {
    return <p>Nenhuma loja permitida para este usuário.</p>;
  }

  return (
    <section className="produtos">
      <div className="produtos-cabecalho">
        <h2>Produtos</h2>
        <p>Produtos de {lojaAtual.nome}, com categoria e regras de alerta.</p>
      </div>

      <div className="produtos-busca">
        <Search size={18} />
        <input
          className="formulario-input produtos-busca-input"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por início do nome"
        />
        {busca && (
          <button
            type="button"
            className="produtos-busca-limpar"
            onClick={limparBusca}
            aria-label="Limpar busca"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {erro && <p className="mensagem mensagem--erro">{erro}</p>}

      {carregando ? (
        <p>Carregando produtos...</p>
      ) : !erro && produtos.length === 0 ? (
        <p>Nenhum produto encontrado nesta loja.</p>
      ) : (
        <div className="produtos-lista">
          {produtos.map((produto) => (
            <article key={produto._id} className="produto-cartao">
              <span className="produto-icone">
                <Package size={20} />
              </span>
              <div className="produto-info">
                <h3>{produto.nome}</h3>
                <p>
                  {produto.categoriaNome}
                  {' · '}
                  {produto.codigoBarras
                    ? `código ${produto.codigoBarras}`
                    : `PLU ${produto.codigoBalancaPlu}`}
                  {' · '}
                  {produto.unidadeControle}
                  {produto.antecedenciaPadraoDias !== undefined
                    ? ` · alerta ${produto.antecedenciaPadraoDias} dias antes`
                    : ''}
                </p>
              </div>
              <span
                className={
                  produto.ativo
                    ? 'produto-status produto-status--ativo'
                    : 'produto-status produto-status--inativo'
                }
              >
                {produto.ativo ? 'Ativo' : 'Inativo'}
              </span>
            </article>
          ))}
        </div>
      )}

      <div className="produtos-paginacao">
        <span>
          {paginacao.total} produtos · página {paginacao.pagina} de{' '}
          {paginacao.totalPaginas}
        </span>

        <label className="produtos-paginacao-limite">
          Por página
          <select
            className="formulario-input"
            value={paginacao.limite}
            onChange={(e) => trocarLimite(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </label>

        <div className="produtos-paginacao-botoes">
          <button
            type="button"
            className="produtos-paginacao-botao"
            onClick={paginaAnterior}
            disabled={!paginacao.temAnterior || carregando}
          >
            <ChevronLeft size={18} />
            Anterior
          </button>
          <button
            type="button"
            className="produtos-paginacao-botao"
            onClick={proximaPagina}
            disabled={!paginacao.temProxima || carregando}
          >
            Próxima
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}