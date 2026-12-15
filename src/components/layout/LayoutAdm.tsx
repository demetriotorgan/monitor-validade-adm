import { Outlet } from 'react-router-dom';
import Sidebar from './sidebar/Sidebar';
import Topbar from './topbar/Topbar' 

export default function LayoutAdm() {
  return (
    <div className="layout-adm">
      <Sidebar />
      <div className="layout-adm-principal">
        <Topbar />
        <main className="layout-adm-conteudo">
          <Outlet />
        </main>
      </div>
    </div>
  );
}