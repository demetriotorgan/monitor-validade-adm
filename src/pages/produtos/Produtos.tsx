import './Produtos.css';
import {
  Ban,
  ChevronLeft,
  ChevronRight,
  Package,
  Pencil,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  useProdutos,
  type FiltroStatusProduto,
  type TipoBuscaProduto,
} from './hooks/useProdutos';

import { useEffect, useRef } from 'react';


export default function Produtos() {
  const {
    lojaAtual,
    carregandoLojas,
    produtos,
    paginacao,
    carregando,
    erro,
    sucesso,
    busca,
    setBusca,
    limparBusca,
    paginaAnterior,
    proximaPagina,
    trocarLimite,
    categorias,
    nome,
    setNome,
    categoriaId,
    setCategoriaId,
    unidadeControle,
    setUnidadeControle,
    codigoBarras,
    setCodigoBarras,
    codigoBalancaPlu,
    setCodigoBalancaPlu,
    vidaUtilTipica,
    setVidaUtilTipica,
    antecedencia,
    setAntecedencia,
    salvando,
    aoSalvar,
    produtoEditando,
    editando,
    iniciarEdicao,
    cancelarEdicao,
    aoSalvarEdicao,
    inativarProduto,
    filtroStatus,
    trocarFiltroStatus,
    reativarProduto,
    tipoBusca,
    trocarTipoBusca,
    categoriaFiltroId,
    trocarCategoriaFiltro,
  } = useProdutos();

  const formularioRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (produtoEditando) {
      formularioRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [produtoEditando]);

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

      <form
        ref={formularioRef}
        className="formulario-form produtos-formulario"
        onSubmit={produtoEditando ? aoSalvarEdicao : aoSalvar}
      >
        <h3>{produtoEditando ? 'Editar produto' : 'Novo produto'}</h3>

        <div className="formulario-group">
          <label className="formulario-label" htmlFor="produto-nome">
            Nome
          </label>
          <input
            id="produto-nome"
            className="formulario-input"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex.: Queijo Mussarela Fatiado 500g"
            required
          />
        </div>

        <div className="produtos-formulario-linha">
          <div className="formulario-group">
            <label className="formulario-label" htmlFor="produto-categoria">
              Categoria
            </label>
            <select
              id="produto-categoria"
              className="formulario-input"
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              required
            >
              {categorias.map((categoria) => (
                <option key={categoria._id} value={categoria._id}>
                  {categoria.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="formulario-group">
            <label className="formulario-label" htmlFor="produto-unidade">
              Unidade de controle
            </label>
            <input
              id="produto-unidade"
              className="formulario-input"
              value={unidadeControle}
              onChange={(e) => setUnidadeControle(e.target.value)}
              placeholder="Ex.: unidade, kg, pacote"
              required
            />
          </div>
        </div>

        <div className="produtos-formulario-linha">
          <div className="formulario-group">
            <label className="formulario-label" htmlFor="produto-codigo-barras">
              Código de barras
            </label>
            <input
              id="produto-codigo-barras"
              className="formulario-input"
              value={codigoBarras}
              onChange={(e) => setCodigoBarras(e.target.value)}
              placeholder="Industrializado"
            />
          </div>

          <div className="formulario-group">
            <label className="formulario-label" htmlFor="produto-plu">
              Código de balança PLU
            </label>
            <input
              id="produto-plu"
              className="formulario-input"
              value={codigoBalancaPlu}
              onChange={(e) => setCodigoBalancaPlu(e.target.value)}
              placeholder="Fatiado ou pesável"
            />
          </div>
        </div>

        <div className="produtos-formulario-linha">
          <div className="formulario-group">
            <label className="formulario-label" htmlFor="produto-vida-util">
              Vida útil típica (dias)
            </label>
            <input
              id="produto-vida-util"
              className="formulario-input"
              type="number"
              min={1}
              value={vidaUtilTipica}
              onChange={(e) => setVidaUtilTipica(e.target.value)}
              placeholder="Ex.: 60"
            />
          </div>

          <div className="formulario-group">
            <label className="formulario-label" htmlFor="produto-antecedencia">
              Antecedência padrão (dias)
            </label>
            <input
              id="produto-antecedencia"
              className="formulario-input"
              type="number"
              min={1}
              value={antecedencia}
              onChange={(e) => setAntecedencia(e.target.value)}
              placeholder="Ex.: 7"
            />
          </div>
        </div>

        {sucesso && <p className="mensagem mensagem--sucesso">{sucesso}</p>}

        <div className="produtos-formulario-acoes">
          <button
            type="submit"
            className="btn-submit"
            disabled={salvando || editando}
          >
            {produtoEditando
              ? editando
                ? 'Salvando...'
                : 'Salvar alterações'
              : salvando
                ? 'Salvando...'
                : 'Criar produto'}
          </button>

          {produtoEditando && (
            <button
              type="button"
              className="produtos-paginacao-botao"
              onClick={cancelarEdicao}
            >
              Cancelar edição
            </button>
          )}
        </div>
      </form>

      <div className="produtos-busca">
        <label className="produtos-filtro-status">
          Buscar por
          <select
            className="formulario-input"
            value={tipoBusca}
            onChange={(e) =>
              trocarTipoBusca(e.target.value as TipoBuscaProduto)
            }
          >
            <option value="nome">Nome</option>
            <option value="codigoBarras">Código de barras</option>
            <option value="codigoBalancaPlu">PLU</option>
          </select>
        </label>
        <label className="produtos-filtro-status">
          Categoria
          <select
            className="formulario-input"
            value={categoriaFiltroId}
            onChange={(e) => trocarCategoriaFiltro(e.target.value)}
          >
            <option value="">Todas</option>
            {categorias.map((categoria) => (
              <option key={categoria._id} value={categoria._id}>
                {categoria.nome}
              </option>
            ))}
          </select>
        </label>
                
        <div className="produtos-busca-campo">
          <input
            className="formulario-input produtos-busca-input"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder={
              tipoBusca === 'nome'
                ? 'Buscar por início do nome'
                : tipoBusca === 'codigoBarras'
                  ? 'Código de barras exato'
                  : 'PLU exato'
            }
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
        <label className="produtos-filtro-status">
          Status
          <select
            className="formulario-input"
            value={filtroStatus}
            onChange={(e) =>
              trocarFiltroStatus(e.target.value as FiltroStatusProduto)
            }
          >
            <option value="todos">Todos</option>
            <option value="ativos">Ativos</option>
            <option value="inativos">Inativos</option>
          </select>
        </label>
      </div>

      {erro && <p className="mensagem mensagem--erro">{erro}</p>}

      {carregando ? (
        <p>Carregando produtos...</p>
      ) : !erro && produtos.length === 0 ? (
        <p>Nenhum produto encontrado nesta loja.</p>
      ) : (
        <div className="produtos-lista">
          {produtos.map((produto) => (
            <article
              key={produto._id}
              className={
                produto.ativo
                  ? 'produto-cartao'
                  : 'produto-cartao produto-cartao--inativo'
              }
            >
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
              <div className="produto-acoes">
                <button
                  type="button"
                  className="produtos-paginacao-botao"
                  onClick={() => iniciarEdicao(produto)}
                  disabled={!produto.ativo}
                >
                  <Pencil size={16} />
                  Editar
                </button>

                {produto.ativo ? (
                  <button
                    type="button"
                    className="produtos-paginacao-botao"
                    onClick={() => void inativarProduto(produto)}
                  >
                    <Ban size={16} />
                    Inativar
                  </button>
                ) : (
                  <button
                    type="button"
                    className="produtos-paginacao-botao"
                    onClick={() => void reativarProduto(produto)}
                  >
                    <RotateCcw size={16} />
                    Reativar
                  </button>
                )}
              </div>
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