import { useEffect, useRef, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type {
  ImportacaoCriada,
  ImportacaoRelatorio,
  ImportacaoStatus,
} from '../../../types/importacao';

export function useImportacao() {
  const { lojaAtual } = useLoja();
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState<ImportacaoStatus | null>(null);
  const [relatorio, setRelatorio] = useState<ImportacaoRelatorio | null>(null);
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
    const resposta = await api.get<{ dados: ImportacaoStatus }>(
      `/importacoes/${importacaoId}/status`,
    );
    const novoStatus = resposta.data.dados;
    setStatus(novoStatus);

    if (novoStatus.status === 'concluida') {
      pararPolling();
      const respostaRelatorio = await api.get<{
        dados: ImportacaoRelatorio;
      }>(`/importacoes/${importacaoId}/relatorio`);
      setRelatorio(respostaRelatorio.data.dados);
    }

    if (novoStatus.status === 'erro') {
      pararPolling();
      setErro(novoStatus.erro || 'A importação terminou com erro.');
    }
  }

  async function iniciarImportacao() {
    if (!lojaAtual || !arquivo) return;

    setEnviando(true);
    setErro('');
    setStatus(null);
    setRelatorio(null);
    pararPolling();

    try {
      const formulario = new FormData();
      formulario.append('arquivo', arquivo);
      formulario.append('storeId', lojaAtual._id);

      const resposta = await api.post<{ dados: ImportacaoCriada }>(
        '/importarProductsExcel',
        formulario,
      );

      const criada = resposta.data.dados;
      await consultarStatus(criada.importacaoId);

      intervaloRef.current = window.setInterval(() => {
        consultarStatus(criada.importacaoId).catch(() => {
          pararPolling();
          setErro('Não foi possível consultar o progresso da importação.');
        });
      }, 1500);
    } catch {
      setErro('Não foi possível iniciar a importação. Confira o arquivo e tente de novo.');
    } finally {
      setEnviando(false);
    }
  }

  const importando =
    enviando ||
    status?.status === 'pendente' ||
    status?.status === 'processando';

  return {
    lojaAtual,
    arquivo,
    setArquivo,
    enviando,
    importando,
    status,
    relatorio,
    erro,
    iniciarImportacao,
  };
}