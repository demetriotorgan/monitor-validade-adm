import { useCallback, useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { ContagemSugerida } from '../../../types/contagem';

export function useContagensSugeridas() {
  const { lojaAtual } = useLoja();
  const [sugeridas, setSugeridas] = useState<ContagemSugerida[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const carregar = useCallback(async () => {
    if (!lojaAtual) return;
    setCarregando(true);
    setErro('');
    try {
      const { data } = await api.get('/listarContagensSugeridas', {
        params: { storeId: lojaAtual._id },
      });
      setSugeridas(data.dados);
    } catch (error) {
      const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
      setErro(mensagem ?? 'Não foi possível carregar as contagens sugeridas.');
    } finally {
      setCarregando(false);
    }
  }, [lojaAtual]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return { sugeridas, carregando, erro, carregar };
}