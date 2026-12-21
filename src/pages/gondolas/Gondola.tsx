import { Store } from 'lucide-react';
import { useGondolas } from './hooks/useGondolas';
import './Gondolas.css';

export default function Gondolas() {
  const {
    lojaAtual, carregandoLojas, gondolas, categorias, carregando,
    erro, sucesso, nome, setNome, categoriaId, setCategoriaId,
    salvando, aoSalvar, nomeDaCategoria,
  } = useGondolas();

  if (carregandoLojas || carregando) return <p>Carregando gôndolas...</p>;
  if (!lojaAtual) return <p>Nenhuma loja permitida para este usuário.</p>;

  return (
    <section className="gondolas">
      <div className="gondolas-cabecalho">
        <h2>Gôndolas</h2>
        <p>Gôndolas de {lojaAtual.nome}, destino das saídas do estoque.</p>
      </div>

      <form className="formulario-form gondolas-formulario" onSubmit={aoSalvar}>
        <h3>Nova gôndola</h3>
        <div className="formulario-group">
          <label className="formulario-label" htmlFor="gondola-nome">Nome</label>
          <input
            id="gondola-nome"
            className="formulario-input"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex.: Laticínios"
            required
          />
        </div>
        <div className="formulario-group">
          <label className="formulario-label" htmlFor="gondola-categoria">
            Categoria ligada (sugestão de destino)
          </label>
          <select
            id="gondola-categoria"
            className="formulario-input"
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
          >
            <option value="">Sem categoria ligada</option>
            {categorias.map((categoria) => (
              <option key={categoria._id} value={categoria._id}>
                {categoria.nome}
              </option>
            ))}
          </select>
        </div>
        {sucesso && <p className="mensagem mensagem--sucesso">{sucesso}</p>}
        <button type="submit" className="btn-submit" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Criar gôndola'}
        </button>
      </form>

      {erro && <p className="mensagem mensagem--erro">{erro}</p>}

      {!erro && gondolas.length === 0 ? (
        <p>Nenhuma gôndola cadastrada nesta loja.</p>
      ) : (
        <div className="gondolas-lista">
          {gondolas.map((gondola) => (
            <article key={gondola._id} className="gondola-cartao">
              <span className="gondola-icone">
                <Store size={20} />
              </span>
              <div className="gondola-info">
                <h3>{gondola.nome}</h3>
                <p>{nomeDaCategoria(gondola.categoriaId)}</p>
              </div>
              <span className={gondola.ativo ? 'gondola-status gondola-status--ativa' : 'gondola-status gondola-status--inativa'}>
                {gondola.ativo ? 'Ativa' : 'Inativa'}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}