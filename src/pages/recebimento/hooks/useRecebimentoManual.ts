import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { LoteRegistrado, OrigemLote } from '../../../types/recebimento';
import type { Produto } from '../../../types/produto';

export function useRecebimentoManual() {
  const { lojaAtual } = useLoja();
  const [origemLote, setOrigemLote] = useState<OrigemLote>('fornecedor');
  const [codigo, setCodigo] = useState('');
  const [lote, setLote] = useState('');
  const [validade, setValidade] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [valorUnitario, setValorUnitario] = useState('');
  const [registrando, setRegistrando] = useState(false);
  const [loteRegistrado, setLoteRegistrado] = useState<LoteRegistrado | null>(null);
  const [erro, setErro] = useState('');

  const [produto, setProduto] = useState<Produto | null>(null);
  const [buscandoProduto, setBuscandoProduto] = useState(false);
  const [produtoNaoEncontrado, setProdutoNaoEncontrado] = useState(false);

  useEffect(() => {
  setProduto(null);
  setProdutoNaoEncontrado(false);

  if (!lojaAtual || !codigo.trim()) return;

  const temporizador = window.setTimeout(() => {
    buscarProduto();
  }, 400);

  return () => window.clearTimeout(temporizador);
}, [codigo, origemLote, lojaAtual]);


  async function buscarProduto() {
    if (!lojaAtual || !codigo.trim()) return;

    setBuscandoProduto(true);
    setProduto(null);
    setProdutoNaoEncontrado(false);
    setErro('');

    try {
      const resposta = await api.get<{ dados: Produto[] }>('/listarProducts', {
        params: {
          storeId: lojaAtual._id,
          ...(origemLote === 'fornecedor'
            ? { codigoBarras: codigo.trim() }
            : { codigoBalancaPlu: codigo.trim() }),
        },
      });

      const encontrado = resposta.data.dados[0] ?? null;
      setProduto(encontrado);
      setProdutoNaoEncontrado(!encontrado);
    } catch {
      setErro('Não foi possível buscar o produto no cadastro-base.');
    } finally {
      setBuscandoProduto(false);
    }
  };

  function trocarCodigo(novoCodigo: string) {
    setCodigo(novoCodigo);
    setProduto(null);
    setProdutoNaoEncontrado(false);
  }

  function trocarOrigem(novaOrigem: OrigemLote) {
    setOrigemLote(novaOrigem);
    setCodigo('');
    setProduto(null);
    setProdutoNaoEncontrado(false);
  }


  async function registrar() {
    if (!lojaAtual) return;

    setRegistrando(true);
    setErro('');
    setLoteRegistrado(null);

    try {
      const resposta = await api.post<{ dados: LoteRegistrado }>(
        '/recebimentoManual',
        {
          storeId: lojaAtual._id,
          ...(origemLote === 'fornecedor'
            ? { codigoBarras: codigo }
            : { codigoBalancaPlu: codigo }),
          origemLote,
          lote,
          validade,
          quantidade: Number(quantidade.replace(',', '.')),
          valorUnitario: Number(valorUnitario.replace(',', '.')),
        },
      );

      setLoteRegistrado(resposta.data.dados);
      setCodigo('');
      setLote('');
      setValidade('');
      setQuantidade('');
      setValorUnitario('');
    } catch (e) {
      const mensagem =
        (e as { response?: { data?: { erro?: string } } })?.response?.data
          ?.erro;
      setErro(mensagem || 'Não foi possível registrar o lote.');
    } finally {
      setRegistrando(false);
    }
  }

  return {
    origemLote,
    setOrigemLote,
    codigo,
    setCodigo,
    lote,
    setLote,
    validade,
    setValidade,
    quantidade,
    setQuantidade,
    valorUnitario,
    setValorUnitario,
    registrando,
    loteRegistrado,
    erro,
    registrar,
    produto,
    buscandoProduto,
    produtoNaoEncontrado,
    buscarProduto,
    trocarCodigo,
    trocarOrigem
  };
}