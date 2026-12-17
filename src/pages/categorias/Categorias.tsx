import { FolderTree } from 'lucide-react';
import { useCategorias } from './hooks/useCategorias';
import './Categorias.css';

export default function Categorias() {
  const {
    lojaAtual,
    carregandoLojas,
    categorias,
    carregando,
    erro,
    sucesso,
    nome,
    setNome,
    slug,
    setSlug,
    slugSugerido,
    antecedencia,
    setAntecedencia,
    descricao,
    setDescricao,
    salvando,
    aoSalvar,
  } = useCategorias();

  if (carregandoLojas || carregando) {
    return <p>Carregando categorias...</p>;
  }

  if (!lojaAtual) {
    return <p>Nenhuma loja permitida para este usuário.</p>;
  }

  return (
    <section className="categorias">
      <div className="categorias-cabecalho">
        <h2>Categorias</h2>
        <p>Categorias de {lojaAtual.nome}, com antecedência padrão de alerta.</p>
      </div>

      <form className="formulario-form categorias-formulario" onSubmit={aoSalvar}>
        <h3>Nova categoria</h3>

        <div className="formulario-group">
          <label className="formulario-label" htmlFor="categoria-nome">
            Nome
          </label>
          <input
            id="categoria-nome"
            className="formulario-input"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex.: Frios"
            required
          />
        </div>

        <div className="formulario-group">
          <label className="formulario-label" htmlFor="categoria-slug">
            Slug
          </label>
          <input
            id="categoria-slug"
            className="formulario-input"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder={slugSugerido || 'Gerado do nome, se vazio'}
          />
        </div>

        <div className="formulario-group">
          <label className="formulario-label" htmlFor="categoria-antecedencia">
            Antecedência padrão (dias)
          </label>
          <input
            id="categoria-antecedencia"
            className="formulario-input"
            type="number"
            min={0}
            value={antecedencia}
            onChange={(e) => setAntecedencia(e.target.value)}
            placeholder="Ex.: 7"
          />
        </div>

        <div className="formulario-group">
          <label className="formulario-label" htmlFor="categoria-descricao">
            Descrição
          </label>
          <input
            id="categoria-descricao"
            className="formulario-input"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Opcional"
          />
        </div>

        {sucesso && <p className="mensagem mensagem--sucesso">{sucesso}</p>}

        <button type="submit" className="btn-submit" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Criar categoria'}
        </button>
      </form>

      {erro && <p className="mensagem mensagem--erro">{erro}</p>}

      {!erro && categorias.length === 0 ? (
        <p>Nenhuma categoria cadastrada nesta loja.</p>
      ) : (
        <div className="categorias-lista">
          {categorias.map((categoria) => (
            <article key={categoria._id} className="categoria-cartao">
              <span className="categoria-icone">
                <FolderTree size={20} />
              </span>
              <div className="categoria-info">
                <h3>{categoria.nome}</h3>
                <p>
                  {categoria.slug}
                  {categoria.antecedenciaPadraoDias
                    ? ` · alerta ${categoria.antecedenciaPadraoDias} dias antes`
                    : ' · sem antecedência padrão'}
                </p>
              </div>
              <span
                className={
                  categoria.ativo
                    ? 'categoria-status categoria-status--ativa'
                    : 'categoria-status categoria-status--inativa'
                }
              >
                {categoria.ativo ? 'Ativa' : 'Inativa'}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}