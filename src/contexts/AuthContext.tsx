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
import type { CargoUsuario, Usuario } from '../types/auth';

interface AuthContextData {
  usuario: Usuario | null;
  carregandoSessao: boolean;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
  temCargo: (...cargos: CargoUsuario[]) => boolean;
}

const AuthContext = createContext<AuthContextData | null>(null);

const TOKEN_KEY = 'monitor-adm-token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregandoSessao, setCarregandoSessao] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUsuario(null);
  }, []);

  useEffect(() => {
    async function restaurarSessao() {
      const token = localStorage.getItem(TOKEN_KEY);

      if (!token) {
        setCarregandoSessao(false);
        return;
      }

      try {
        const resposta = await api.get('/auth/me');
        setUsuario(resposta.data.dados);
      } catch {
        logout();
      } finally {
        setCarregandoSessao(false);
      }
    }

    void restaurarSessao();
  }, [logout]);

  const login = useCallback(async (email: string, senha: string) => {
    const resposta = await api.post('/auth/login', { email, senha });
    const { token, usuario: usuarioLogado } = resposta.data.dados;

    localStorage.setItem(TOKEN_KEY, token);
    setUsuario(usuarioLogado);
  }, []);

  const temCargo = useCallback(
    (...cargos: CargoUsuario[]) =>
      usuario ? cargos.includes(usuario.cargo) : false,
    [usuario]
  );

  const valor = useMemo(
    () => ({ usuario, carregandoSessao, login, logout, temCargo }),
    [usuario, carregandoSessao, login, logout, temCargo]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error('useAuth precisa estar dentro de AuthProvider');
  }

  return contexto;
}