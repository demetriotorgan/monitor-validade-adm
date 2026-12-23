import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { LoteConsultado, MovimentoItem } from '../../../types/movimento';

export function useCorrecao() {
  const { lojaAtual } = useLoja();
  const [codigo, setCodigo] = useState('');
  const [lote, setLote] = useState<LoteConsultado | null>(null);
  const [movimentos, setMovimentos] = useState<MovimentoItem[]>([]);
  const [motivoEstorno, setMotivoEstorno] = useState('');
  const [quantidadeAjuste, setQuantidadeAjuste] = useState('');
  const [sinalAjuste, setSinalAjuste] = useState<'mais' | 'menos'>('menos');
  const [motivoAjuste, setMotivoAjuste] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  useEffect(() => {
    const limpo = codigo.trim().toUpperCase();
    if (!/^MV1-[A-Z2-9]{8}$/.test(limpo)) return;
    const temporizador = setTimeout(() => buscar(), 400);
    return () => clearTimeout(temporizador);
  }, [codigo]);

  async function buscar() {
    if (!lojaAtual || !codigo.trim()) return;
    setCarregando(true);
    setErro('');
    setSucesso('');
    try {
      const params = { storeId: lojaAtual._id, codigoUnico: codigo.trim().toUpperCase() };
      const [derivados, lista] = await Promise.all([
        api.get('/consultarDerivados', { params }),
        api.get('/listarMovimentos', { params }),
      ]);
      setLote(derivados.data.dados);
      setMovimentos(lista.data.dados);
    } catch (error) {
      const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
      setErro(mensagem ?? 'Não foi possível consultar este código.');
      setLote(null);
      setMovimentos([]);
    } finally {
      setCarregando(false);
    }
  }

  async function estornar(movimentoId: string) {
    if (!lojaAtual) return;
    if (!motivoEstorno.trim()) {
      setErro('Informe o motivo do estorno.');
      return;
    }
    setCarregando(true);
    setErro('');
    setSucesso('');
    try {
      await api.post('/estornarMovimento', {
        storeId: lojaAtual._id,
        movimentoId,
        motivo: motivoEstorno.trim(),
        idempotenciaChave: crypto.randomUUID(),
      });
      setSucesso('Movimento estornado com sucesso.');
      setMotivoEstorno('');
      await buscar();
    } catch (error) {
      const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
      setErro(mensagem ?? 'Não foi possível estornar o movimento.');
    } finally {
      setCarregando(false);
    }
  }

  async function ajustar() {
    if (!lojaAtual || !lote) return;
    const valor = Number(quantidadeAjuste.replace(',', '.'));
    if (!valor || valor <= 0) {
      setErro('Informe uma quantidade maior que zero.');
      return;
    }
    if (!motivoAjuste.trim()) {
      setErro('Informe o motivo do ajuste.');
      return;
    }
    setCarregando(true);
    setErro('');
    setSucesso('');
    try {
      await api.post('/ajustarEstoque', {
        storeId: lojaAtual._id,
        codigoUnico: lote.codigoUnico,
        quantidade: valor,
        sinal: sinalAjuste,
        motivo: motivoAjuste.trim(),
        idempotenciaChave: crypto.randomUUID(),
      });
      setSucesso('Estoque ajustado com sucesso.');
      setQuantidadeAjuste('');
      setMotivoAjuste('');
      await buscar();
    } catch (error) {
      const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
      setErro(mensagem ?? 'Não foi possível ajustar o estoque.');
    } finally {
      setCarregando(false);
    }
  }

  return {
    codigo, setCodigo, lote, movimentos,
    motivoEstorno, setMotivoEstorno,
    quantidadeAjuste, setQuantidadeAjuste, sinalAjuste, setSinalAjuste,
    motivoAjuste, setMotivoAjuste,
    carregando, erro, sucesso, buscar, estornar, ajustar,
  };
}