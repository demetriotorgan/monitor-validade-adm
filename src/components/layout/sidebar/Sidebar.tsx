import './Sidebar.css';
import {
  BellRing,
  CalendarClock,
  FolderTree,
  History,
  LayoutDashboard,
  Package,
  Store,
  Truck,
  Upload,
  Users,
  BarChart3,
  LogOut,
  ArrowRightLeft,
  Trash2,
  RotateCcw,
  ClipboardCheck,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import logo from '../../../assets/logo.png';

function classeItem({ isActive }: { isActive: boolean }) {
  return isActive ? 'sidebar-item sidebar-item--ativo' : 'sidebar-item';
}

export default function Sidebar() {
  const { usuario, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-marca"><img src={logo} alt="" />VIGIA</div>

      <nav className="sidebar-nav">
        <p className="sidebar-secao">Visão geral</p>
        <NavLink to="/" end className={classeItem}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <span className="sidebar-item sidebar-item--desabilitado">
          <BellRing size={18} /> Alertas
        </span>
        <NavLink to="/validades" end className={classeItem}>
          <CalendarClock size={18} /> Validades
        </NavLink>

        <NavLink to="/contagens" end className={classeItem}>
          <ClipboardCheck size={18} /> Contagens Sugeridas
        </NavLink>       

        <p className="sidebar-secao">Cadastro-base</p>

        <NavLink to="/categorias" className={classeItem}>
          <FolderTree size={18} /> Categorias
        </NavLink>

        <NavLink to="/produtos" className={classeItem}>
          <Package size={18} /> Produtos
        </NavLink>

        <NavLink to="/importacao" className={classeItem}>
          <Upload size={18} /> Importação
        </NavLink>

        <p className="sidebar-secao">Operação</p>
        <NavLink to="/recebimento" className={classeItem}>
          <Truck size={18} /> Recebimento
        </NavLink>

        <NavLink to="/saida" className={classeItem}>
          <ArrowRightLeft size={18} /> Saída para área de vendas
        </NavLink>

        <NavLink to="/perda" className={classeItem}>
          <Trash2 size={18} />
          Registrar perda
        </NavLink>

        <NavLink to="/correcao" className={classeItem}>
          <RotateCcw size={18} />
          Estorno e ajuste
        </NavLink>

        <span className="sidebar-item sidebar-item--desabilitado">
          <History size={18} /> Histórico de alertas
        </span>

        <span className="sidebar-item sidebar-item--desabilitado">
          <BarChart3 size={18} /> Métricas
        </span>

        {usuario?.cargo === 'ADMIN' && (
          <>
            <p className="sidebar-secao">Administração</p>
            <span className="sidebar-item sidebar-item--desabilitado">
              <Users size={18} /> Usuários
            </span>
            <span className="sidebar-item sidebar-item--desabilitado">
              <Store size={18} /> Lojas
            </span>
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
          <LogOut size={18} /> Sair
        </button>
      </div>
    </aside>
  );
}