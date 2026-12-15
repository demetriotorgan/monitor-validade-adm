import { useEffect, useState, type FormEvent } from 'react';
import { FolderTree } from 'lucide-react';
import { useLoja } from '../../contexts/LojaContext';
import { criarCategoria, listarCategorias } from '../../services/categorias';
import type { Categoria } from '../../types/categoria';
import './Categorias.css';

export default function Categorias() {
  const { lojaAtual, carregandoLojas } = useLoja();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const [nome, setNome] = useState('');
  const [slug, setSlug] = useState('');
  const [antecedencia, setAntecedencia] = useState('');
  const [descricao, setDescricao] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [sucesso, setSucesso] = useState('');

  function gerarSlug(valor: string) {
    return valor
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  async function aoSalvar(evento: FormEvent) {
    evento.preventDefault();
    if (!lojaAtual) return;

    setSalvando(true);
    setErro('');
    setSucesso('');

    try {
      const nova = await criarCategoria({
        storeId: lojaAtual._id,
        nome: nome.trim(),
        slug: slug.trim() || gerarSlug(nome),
        antecedenciaPadraoDias: antecedencia
          ? Number(antecedencia)
          : undefined,
        descricao: descricao.trim() || undefined,
      });

      setCategorias((atuais) =>
        [...atuais, nova].sort((a, b) => a.nome.localeCompare(b.nome)),
      );
      setNome('');
      setSlug('');
      setAntecedencia('');
      setDescricao('');
      setSucesso(`Categoria "${nova.nome}" criada.`);
    } catch {
      setErro(
        'Não foi possível criar a categoria. Confira se o slug já existe nesta loja.',
      );
    } finally {
      setSalvando(false);
    }
  }

  useEffect(() => {
    async function carregar() {
      if (!lojaAtual) {
        setCategorias([]);
        return;
      }

      setCarregando(true);
      setErro('');

      try {
        const dados = await listarCategorias(lojaAtual._id);
        setCategorias(dados);
      } catch {
        setErro('Não foi possível carregar as categorias.');
      } finally {
        setCarregando(false);
      }
    }

    void carregar();
  }, [lojaAtual]);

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
            placeholder={nome ? gerarSlug(nome) : 'Gerado do nome, se vazio'}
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