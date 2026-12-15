import { useState, type FormEvent } from 'react';
import { Lock, Mail } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Login.css';

export default function Login() {
  const { usuario, carregandoSessao, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (carregandoSessao) {
    return (
      <main className="login-pagina">
        <p>Carregando sessão...</p>
      </main>
    );
  }

  if (usuario) return <Navigate to="/" replace />;

  async function aoEnviar(evento: FormEvent) {
    evento.preventDefault();
    setErro('');
    setEnviando(true);

    try {
      await login(email, senha);
      navigate('/', { replace: true });
    } catch {
      setErro('Email ou senha inválidos');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="login-pagina">
      <section className="login-cartao">
        <div className="login-marca">
          <h1>Sistema - VIGIA</h1>
          <p>Área administrativa</p>
        </div>

        <form className="formulario-form login-formulario" onSubmit={aoEnviar}>
          <div className="formulario-group">
            <label className="formulario-label" htmlFor="login-email">
              Email
            </label>
            <div className="formulario-input-wrapper">
              <Mail className="formulario-input-icon" size={18} />
              <input
                id="login-email"
                className="formulario-input formulario-input--with-icon"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@empresa.com.br"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="formulario-group">
            <label className="formulario-label" htmlFor="login-senha">
              Senha
            </label>
            <div className="formulario-input-wrapper">
              <Lock className="formulario-input-icon" size={18} />
              <input
                id="login-senha"
                className="formulario-input formulario-input--with-icon"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Sua senha"
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          {erro && <p className="mensagem mensagem--erro">{erro}</p>}

          <button type="submit" className="btn-submit" disabled={enviando}>
            {enviando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </section>
    </main>
  );
}