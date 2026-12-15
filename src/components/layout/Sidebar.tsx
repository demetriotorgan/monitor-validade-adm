import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Sidebar() {
  const { usuario, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-marca">Monitor de Validade</div>

      <nav className="sidebar-nav">
        <p className="sidebar-secao">Visão geral</p>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? 'sidebar-item sidebar-item--ativo' : 'sidebar-item'
          }
        >
          Dashboard
        </NavLink>
        <span className="sidebar-item sidebar-item--desabilitado">Alertas</span>
        <span className="sidebar-item sidebar-item--desabilitado">Validades</span>

        <p className="sidebar-secao">Cadastro-base</p>
        <span className="sidebar-item sidebar-item--desabilitado">Categorias</span>
        <span className="sidebar-item sidebar-item--desabilitado">Produtos</span>
        <span className="sidebar-item sidebar-item--desabilitado">Importação</span>

        <p className="sidebar-secao">Operação</p>
        <span className="sidebar-item sidebar-item--desabilitado">Recebimento</span>
        <span className="sidebar-item sidebar-item--desabilitado">Histórico de alertas</span>
        <span className="sidebar-item sidebar-item--desabilitado">Métricas</span>

        {usuario?.cargo === 'ADMIN' && (
          <>
            <p className="sidebar-secao">Administração</p>
            <span className="sidebar-item sidebar-item--desabilitado">Usuários</span>
            <span className="sidebar-item sidebar-item--desabilitado">Lojas</span>
          </>
        )}
      </nav>

      <div className="sidebar-rodape">
        <p className="sidebar-usuario">
          {usuario?.nome}
          <span>
            {usuario?.cargo} · {usuario?.email}
          </span>
        </p>
        <button type="button" className="sidebar-sair" onClick={logout}>
          Sair
        </button>
      </div>
    </aside>
  );
}