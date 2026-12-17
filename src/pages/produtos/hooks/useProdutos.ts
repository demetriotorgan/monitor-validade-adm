import { useEffect, useState } from 'react';
import { useLoja } from '../../../contexts/LojaContext';
import { api } from '../../../services/api';
import type {
  ListarProdutosResposta,
  Paginacao,
  Produto,
} from '../../../types/produto';

const PAGINACAO_INICIAL: Paginacao = {
  pagina: 1,
  limite: 20,
  total: 0,
  totalPaginas: 1,
  temAnterior: false,
  temProxima: false,
};

export function useProdutos() {
  const { lojaAtual, carregandoLojas } = useLoja();

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [paginacao, setPaginacao] = useState<Paginacao>(PAGINACAO_INICIAL);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const [busca, setBusca] = useState('');
  const [buscaAplicada, setBuscaAplicada] = useState('');
  const [pagina, setPagina] = useState(1);
  const [limite, setLimite] = useState(20);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setBuscaAplicada(busca.trim());
      setPagina(1);
    }, 400);

    return () => clearTimeout(temporizador);
  }, [busca]);

  useEffect(() => {
    setPagina(1);
  }, [lojaAtual]);

  useEffect(() => {
    async function carregar() {
      if (!lojaAtual) {
        setProdutos([]);
        setPaginacao(PAGINACAO_INICIAL);
        return;
      }

      setCarregando(true);
      setErro('');

      try {
        const resposta = await api.get<ListarProdutosResposta>(
          '/listarProducts',
          {
            params: {
              storeId: lojaAtual._id,
              pagina,
              limite,
              busca: buscaAplicada || undefined,
            },
          },
        );

        setProdutos(resposta.data.dados);
        setPaginacao(resposta.data.paginacao);
      } catch {
        setErro('Não foi possível carregar os produtos.');
      } finally {
        setCarregando(false);
      }
    }

    void carregar();
  }, [lojaAtual, pagina, limite, buscaAplicada]);

  function paginaAnterior() {
    setPagina((atual) => Math.max(1, atual - 1));
  }

  function proximaPagina() {
    setPagina((atual) => Math.min(paginacao.totalPaginas, atual + 1));
  }

  function trocarLimite(novoLimite: number) {
    setLimite(novoLimite);
    setPagina(1);
  }

  function limparBusca() {
    setBusca('');
  }

  return {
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
  };
}