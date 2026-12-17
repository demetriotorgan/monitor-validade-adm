import { useEffect, useState, type FormEvent } from 'react';
import { useLoja } from '../../../contexts/LojaContext';
import { api } from '../../../services/api';
import type { Categoria, CriarCategoriaInput } from '../../../types/categoria';
import { gerarSlug } from '../../../utils/texto';

export function useCategorias() {
  const { lojaAtual, carregandoLojas } = useLoja();

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const [nome, setNome] = useState('');
  const [slug, setSlug] = useState('');
  const [antecedencia, setAntecedencia] = useState('');
  const [descricao, setDescricao] = useState('');
  const [salvando, setSalvando] = useState(false);

  const slugSugerido = nome ? gerarSlug(nome) : '';

  useEffect(() => {
    async function carregar() {
      if (!lojaAtual) {
        setCategorias([]);
        return;
      }

      setCarregando(true);
      setErro('');

      try {
        const resposta = await api.get('/listarCategorys', {
          params: { storeId: lojaAtual._id },
        });
        setCategorias(resposta.data.dados);
      } catch {
        setErro('Não foi possível carregar as categorias.');
      } finally {
        setCarregando(false);
      }
    }

    void carregar();
  }, [lojaAtual]);

  async function aoSalvar(evento: FormEvent) {
    evento.preventDefault();
    if (!lojaAtual) return;

    setSalvando(true);
    setErro('');
    setSucesso('');

    const dados: CriarCategoriaInput = {
      storeId: lojaAtual._id,
      nome: nome.trim(),
      slug: slug.trim() || gerarSlug(nome),
      antecedenciaPadraoDias: antecedencia ? Number(antecedencia) : undefined,
      descricao: descricao.trim() || undefined,
    };

    try {
      const resposta = await api.post('/salvarCategory', dados);
      const nova: Categoria = resposta.data.dados;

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

  return {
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
  };
}