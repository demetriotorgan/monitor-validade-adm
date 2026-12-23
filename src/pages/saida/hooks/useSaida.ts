import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { LoteConsultado } from '../../../types/movimento';

export function useSaida() {
  const { lojaAtual } = useLoja();
  const [codigo, setCodigo] = useState('');
  const [lote, setLote] = useState<LoteConsultado | null>(null);
  const [quantidade, setQuantidade] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  useEffect(() => {
  const limpo = codigo.trim().toUpperCase();
  if (!/^MV1-[A-Z2-9]{8}$/.test(limpo)) return;
  const temporizador = setTimeout(() => buscarLote(), 400);
  return () => clearTimeout(temporizador);
}, [codigo]);

  async function buscarLote() {
    if (!lojaAtual || !codigo.trim()) return;
    setCarregando(true);
    setErro('');
    setSucesso('');
    setLote(null);
    
    try {
      const { data } = await api.get('/consultarDerivados', {
        params: { storeId: lojaAtual._id, codigoUnico: codigo.trim().toUpperCase() },
      });
      setLote(data.dados);
    } catch (error) {
      const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
      setErro(mensagem ?? 'Não foi possível consultar este código.');
    } finally {
      setCarregando(false);
    }
  }

  async function registrarSaida() {
    if (!lojaAtual || !lote) return;
    const valor = Number(quantidade.replace(',', '.'));
    if (!valor || valor <= 0) {
      setErro('Informe uma quantidade maior que zero.');
      return;
    }
    setCarregando(true);
    setErro('');
    setSucesso('');
    try {
      await api.post('/registrarSaida', {
        storeId: lojaAtual._id,
        codigoUnico: lote.codigoUnico,
        quantidade: valor,
        idempotenciaChave: crypto.randomUUID(),
      });
      setSucesso(`Saída de ${valor} ${lote.unidadeSnapshot} registrada.`);
      setQuantidade('');
      await buscarLote();
    } catch (error) {
      const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
      setErro(mensagem ?? 'Não foi possível registrar a saída.');
    } finally {
      setCarregando(false);
    }
  }

  return {
    codigo, setCodigo, lote,
    quantidade, setQuantidade, carregando, erro, sucesso,
    buscarLote, registrarSaida,
  };
}