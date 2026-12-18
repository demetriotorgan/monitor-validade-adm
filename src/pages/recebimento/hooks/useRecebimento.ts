import { useEffect, useRef, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { RecebimentoCriado, RecebimentoRelatorio, RecebimentoStatus } from '../../../types/recebimento';

export function useRecebimento() {
  const { lojaAtual } = useLoja();
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [recebendo, setRecebendo] = useState(false);
  const [status, setStatus] = useState<RecebimentoStatus | null>(null);
  const [relatorio, setRelatorio] = useState<RecebimentoRelatorio | null>(null);
  const [erro, setErro] = useState('');
  const intervaloRef = useRef<number | null>(null);

  function pararPolling() {
    if (intervaloRef.current) {
      window.clearInterval(intervaloRef.current);
      intervaloRef.current = null;
    }
  }

  useEffect(() => pararPolling, []);

  useEffect(() => {
    pararPolling();
    setArquivo(null);
    setStatus(null);
    setRelatorio(null);
    setErro('');
  }, [lojaAtual]);

  async function consultarStatus(importacaoId: string) {
    const resposta = await api.get<{ dados: RecebimentoStatus }>(
      `/recebimentos/${importacaoId}/status`,
    );
    const novoStatus = resposta.data.dados;
    setStatus(novoStatus);

    if (novoStatus.status === 'concluida') {
      pararPolling();
      const respostaRelatorio = await api.get<{
        dados: RecebimentoRelatorio;
      }>(`/recebimentos/${importacaoId}/relatorio`);
      setRelatorio(respostaRelatorio.data.dados);
    }

    if (novoStatus.status === 'erro') {
      pararPolling();
      setErro(novoStatus.erro || 'O recebimento terminou com erro.');
    }
  }

  async function iniciarRecebimento() {
    if (!lojaAtual || !arquivo) return;

    setRecebendo(true);
    setErro('');
    setStatus(null);
    setRelatorio(null);
    pararPolling();

    try {
      const formulario = new FormData();
      formulario.append('arquivo', arquivo);
      formulario.append('storeId', lojaAtual._id);

      const resposta = await api.post<{ dados: RecebimentoCriado }>(
        '/importarRecebimentoExcel',
        formulario,
      );

      const criada = resposta.data.dados;
      await consultarStatus(criada.importacaoId);

      intervaloRef.current = window.setInterval(() => {
        consultarStatus(criada.importacaoId).catch(() => {
          pararPolling();
          setErro('Não foi possível consultar o progresso do recebimento.');
        });
      }, 1500);
    } catch {
      setErro('Não foi possível iniciar o recebimento.');
    } finally {
      setRecebendo(false);
    }
  }

  const processando =
    recebendo ||
    status?.status === 'pendente' ||
    status?.status === 'processando';

  return {
    lojaAtual,
    arquivo,
    setArquivo,
    recebendo,
    processando,
    status,
    relatorio,
    erro,
    iniciarRecebimento,
  };
}