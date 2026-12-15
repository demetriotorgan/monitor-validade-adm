import './Topbar.css';
import { useLocation } from 'react-router-dom';
import SeletorLoja from '../SeletorLoja';
import { Bell, Search } from 'lucide-react';

const TITULOS: Record<string, string> = {
  '/': 'Dashboard',
  '/categorias': 'Categorias',
  '/produtos': 'Produtos',
  '/importacao': 'Importação',
};

export default function Topbar() {
  const { pathname } = useLocation();

  return (
    <header className="topbar">
      <h1 className="topbar-titulo">
        {TITULOS[pathname] ?? 'Monitor de Validade'}
      </h1>

      <div className="topbar-acoes">
        <SeletorLoja />

        <button
          type="button"
          className="topbar-icone"
          aria-label="Busca rápida de registro de validade"
          title="Busca rápida de registro de validade"
        >
          <Search size={20} />
        </button>

        <button
          type="button"
          className="topbar-icone"
          aria-label="Alertas pendentes"
          title="Alertas pendentes"
        >
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}