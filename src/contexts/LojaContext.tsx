import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { api } from '../services/api';
import type { Loja } from '../types/auth';
import { useAuth } from './AuthContext';

interface LojaContextData {
  lojas: Loja[];
  lojaAtual: Loja | null;
  carregandoLojas: boolean;
  selecionarLoja: (lojaId: string) => void;
}

const LojaContext = createContext<LojaContextData | null>(null);

const LOJA_KEY = 'monitor-adm-loja-atual';

export function LojaProvider({ children }: { children: ReactNode }) {
  const { usuario } = useAuth();
  const [lojas, setLojas] = useState<Loja[]>([]);
  const [lojaAtual, setLojaAtual] = useState<Loja | null>(null);
  const [carregandoLojas, setCarregandoLojas] = useState(false);

  useEffect(() => {
    async function carregarLojas() {
      if (!usuario) {
        setLojas([]);
        setLojaAtual(null);
        return;
      }

      setCarregandoLojas(true);

      try {
        const resposta = await api.get('/lojas/minhas');
        const lojasPermitidas: Loja[] = resposta.data.dados;
        setLojas(lojasPermitidas);

        const lojaSalvaId = localStorage.getItem(LOJA_KEY);
        const lojaSalva = lojasPermitidas.find((loja) => loja._id === lojaSalvaId);

        setLojaAtual(lojaSalva ?? lojasPermitidas[0] ?? null);
      } catch {
        setLojas([]);
        setLojaAtual(null);
      } finally {
        setCarregandoLojas(false);
      }
    }

    void carregarLojas();
  }, [usuario]);

  const selecionarLoja = useCallback(
    (lojaId: string) => {
      const loja = lojas.find((item) => item._id === lojaId);

      if (!loja) return;

      localStorage.setItem(LOJA_KEY, loja._id);
      setLojaAtual(loja);
    },
    [lojas]
  );

  const valor = useMemo(
    () => ({ lojas, lojaAtual, carregandoLojas, selecionarLoja }),
    [lojas, lojaAtual, carregandoLojas, selecionarLoja]
  );

  return <LojaContext.Provider value={valor}>{children}</LojaContext.Provider>;
}

export function useLoja() {
  const contexto = useContext(LojaContext);

  if (!contexto) {
    throw new Error('useLoja precisa estar dentro de LojaProvider');
  }

  return contexto;
}