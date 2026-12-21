import { useEffect, useState, type FormEvent } from 'react';
import { useLoja } from '../../../contexts/LojaContext';
import { api } from '../../../services/api';
import type { Categoria } from '../../../types/categoria';
import type { CriarGondolaInput, Gondola } from '../../../types/gondola';

function mensagemDoBackend(error: unknown, padrao: string): string {
  const dados = (error as { response?: { data?: { erro?: string } } })?.response?.data;
  return dados?.erro ?? padrao;
}

export function useGondolas() {
  const { lojaAtual, carregandoLojas } = useLoja();
  const [gondolas, setGondolas] = useState<Gondola[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [nome, setNome] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    async function carregar() {
      if (!lojaAtual) {
        setGondolas([]);
        setCategorias([]);
        return;
      }
      setCarregando(true);
      setErro('');
      try {
        const [resGondolas, resCategorias] = await Promise.all([
          api.get('/listarGondolas', { params: { storeId: lojaAtual._id } }),
          api.get('/listarCategorys', { params: { storeId: lojaAtual._id } }),
        ]);
        setGondolas(resGondolas.data.dados);
        setCategorias(resCategorias.data.dados);
      } catch (error) {
        setErro(mensagemDoBackend(error, 'Não foi possível carregar as gôndolas.'));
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
    const dados: CriarGondolaInput = {
      storeId: lojaAtual._id,
      nome: nome.trim(),
      categoriaId: categoriaId || undefined,
    };
    try {
      const resposta = await api.post('/salvarGondola', dados);
      const nova: Gondola = resposta.data.dados;
      setGondolas((atuais) => [...atuais, nova].sort((a, b) => a.nome.localeCompare(b.nome)));
      setNome('');
      setCategoriaId('');
      setSucesso(`Gôndola "${nova.nome}" criada.`);
    } catch (error) {
      setErro(mensagemDoBackend(error, 'Não foi possível criar a gôndola.'));
    } finally {
      setSalvando(false);
    }
  }

  function nomeDaCategoria(id?: string): string {
    return categorias.find((c) => c._id === id)?.nome ?? 'sem categoria ligada';
  }

  return {
    lojaAtual, carregandoLojas, gondolas, categorias, carregando,
    erro, sucesso, nome, setNome, categoriaId, setCategoriaId,
    salvando, aoSalvar, nomeDaCategoria,
  };
}