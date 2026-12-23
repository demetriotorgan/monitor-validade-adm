import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { LoteOpcaoPerda } from '../../../types/perda';

export function usePerda() {
  const { lojaAtual } = useLoja();
  const [codigo, setCodigo] = useState('');
  const [lotes, setLotes] = useState<LoteOpcaoPerda[]>([]);
  const [codigoUnico, setCodigoUnico] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [valorUnitario, setValorUnitario] = useState('');
  const [motivo, setMotivo] = useState('');
  const [naoIdentificado, setNaoIdentificado] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  useEffect(() => {
    const limpo = codigo.trim();
    if (!/^\d{4,14}$/.test(limpo)) return;
    const temporizador = setTimeout(() => buscarLotes(), 400);
    return () => clearTimeout(temporizador);
  }, [codigo]);

  async function buscarLotes() {
    if (!lojaAtual || !codigo.trim()) return;
    setCarregando(true);
    setErro('');
    setSucesso('');
    setLotes([]);
    setCodigoUnico('');
    try {
      const { data } = await api.get('/listarBatches', {
        params: { storeId: lojaAtual._id, busca: codigo.trim() },
      });
      setLotes(data.dados);
      if (data.dados.length === 0) {
        setErro('Nenhum lote encontrado para este código. Registre sem lote ou como não identificado.');
      }
    } catch (error) {
      const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
      setErro(mensagem ?? 'Não foi possível buscar os lotes deste código.');
    } finally {
      setCarregando(false);
    }
  }

  async function registrarPerda() {
    if (!lojaAtual) return;
    const valorQuantidade = Number(quantidade.replace(',', '.'));
    if (!valorQuantidade || valorQuantidade <= 0) {
      setErro('Informe uma quantidade maior que zero.');
      return;
    }
    if (!motivo.trim()) {
      setErro('Informe o motivo da perda.');
      return;
    }
    const valorManual = Number(valorUnitario.replace(',', '.'));
    if (!codigoUnico && (!valorManual || valorManual <= 0)) {
      setErro('Perda sem lote exige valor unitário manual.');
      return;
    }
    setCarregando(true);
    setErro('');
    setSucesso('');
    try {
      const codigoLimpo = codigo.trim();
      await api.post('/registrarPerda', {
        storeId: lojaAtual._id,
        ...(naoIdentificado ? {} : codigoLimpo.length > 8 ? { codigoBarras: codigoLimpo } : { codigoBalancaPlu: codigoLimpo }),
        ...(codigoUnico ? { codigoUnico } : {}),
        quantidade: valorQuantidade,
        ...(codigoUnico ? {} : { valorUnitario: valorManual }),
        motivo: motivo.trim(),
        idempotenciaChave: crypto.randomUUID(),
      });
      setSucesso('Perda registrada com sucesso.');
      setQuantidade('');
      setValorUnitario('');
      setMotivo('');
    } catch (error) {
      const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
      setErro(mensagem ?? 'Não foi possível registrar a perda.');
    } finally {
      setCarregando(false);
    }
  }

  return {
    codigo, setCodigo, lotes, codigoUnico, setCodigoUnico,
    quantidade, setQuantidade, valorUnitario, setValorUnitario,
    motivo, setMotivo, naoIdentificado, setNaoIdentificado,
    carregando, erro, sucesso, buscarLotes, registrarPerda,
  };
}