import { useCallback, useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type {
  AlertaDetalhe,
  DesfechoAlerta,
  TipoAcaoAlerta,
} from '../../../types/alerta';

export interface NovaAcaoAlerta {
  tipo: TipoAcaoAlerta;
  quantidadeAfetada?: number;
  precoAntes?: number;
  precoDepois?: number;
  observacao?: string;
  contagemId?: string;
  perdaId?: string;
}

function mensagemDoErro(erro: unknown, padrao: string): string {
  const resposta = (erro as { response?: { data?: { erro?: string } } })
    ?.response?.data;
  return resposta?.erro ?? padrao;
}

export function useAlertaDetalhe(alertaId: string | undefined) {
  const { lojaAtual } = useLoja();
  const [detalhe, setDetalhe] = useState<AlertaDetalhe | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const carregar = useCallback(async () => {
    if (!lojaAtual || !alertaId) return;
    setCarregando(true);
    setErro(null);
    try {
      const { data } = await api.get('/consultarAlerta', {
        params: { storeId: lojaAtual._id, alertaId },
      });
      setDetalhe(data.dados);
    } catch (e) {
      setErro(mensagemDoErro(e, 'Não foi possível carregar o alerta.'));
    } finally {
      setCarregando(false);
    }
  }, [lojaAtual, alertaId]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const registrarAcao = useCallback(
    async (acao: NovaAcaoAlerta): Promise<boolean> => {
      if (!lojaAtual || !alertaId) return false;
      setEnviando(true);
      setErro(null);
      try {
        await api.post('/registrarAcaoAlerta', {
          storeId: lojaAtual._id,
          alertaId,
          idempotenciaChave: crypto.randomUUID(),
          ...acao,
        });
        await carregar();
        return true;
      } catch (e) {
        setErro(mensagemDoErro(e, 'Não foi possível registrar a ação.'));
        return false;
      } finally {
        setEnviando(false);
      }
    },
    [lojaAtual, alertaId, carregar],
  );

  async function registrarContagem(quantidadeContada: number) {
    if (!lojaAtual || !detalhe) return false;
    setEnviando(true);
    setErro(null);
    try {
      const { data: resposta } = await api.post('/registrarContagem', {
        storeId: lojaAtual._id,
        codigoUnico: detalhe.codigoUnico,
        tipo: 'intencional',
        motivo: 'Contagem a partir do alerta',
        quantidadeContada,
        idempotenciaChave: crypto.randomUUID(),
      });
      return await registrarAcao({
        tipo: 'contagem',
        contagemId: resposta.dados._id,
      });
    } catch (error) {
      setErro(mensagemDoErro(error, 'Não foi possível registrar a contagem.'));
      return false;
    } finally {
      setEnviando(false);
    }
  }

  async function registrarPerda(quantidade: number, motivo: string) {
    if (!lojaAtual || !detalhe) return false;
    setEnviando(true);
    setErro(null);
    try {
      const { data: resposta } = await api.post('/registrarPerda', {
        storeId: lojaAtual._id,
        codigoUnico: detalhe.codigoUnico,
        quantidade,
        motivo,
        idempotenciaChave: crypto.randomUUID(),
      });
      return await registrarAcao({
        tipo: 'perda',
        perdaId: resposta.dados._id,
      });
    } catch (error) {
      setErro(mensagemDoErro(error, 'Não foi possível registrar a perda.'));
      return false;
    } finally {
      setEnviando(false);
    }
  }

  const encerrar = useCallback(
    async (desfecho: DesfechoAlerta, observacao?: string): Promise<boolean> => {
      if (!lojaAtual || !alertaId) return false;
      setEnviando(true);
      setErro(null);
      try {
        await api.post('/encerrarAlerta', {
          storeId: lojaAtual._id,
          alertaId,
          desfecho,
          observacao,
        });
        await carregar();
        return true;
      } catch (e) {
        setErro(mensagemDoErro(e, 'Não foi possível encerrar o alerta.'));
        return false;
      } finally {
        setEnviando(false);
      }
    },
    [lojaAtual, alertaId, carregar],
  );

  return {
    detalhe,
    carregando,
    erro,
    enviando,
    registrarAcao,
    encerrar,
    registrarContagem,
    registrarPerda
  };
}