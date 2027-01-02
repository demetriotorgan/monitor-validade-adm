import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Inicio from './pages/inicio/Inicio'; 
import Login from './pages/login/Login';
import LayoutAdm from './components/layout/LayoutAdm';
import Categorias from './pages/categorias/Categorias';
import Produtos from './pages/produtos/Produtos';
import { Importacao } from './pages/importacao/Importacao'; 
import { Recebimento } from './pages/recebimento/Recebimento';
import { Validades } from './pages/validades/Validades';
import { Saida } from './pages/saida/Saida';
import { Perda } from './pages/perda/Perda';
import { Correcao } from './pages/correcao/Correcao';
import { ContagensSugeridas } from './pages/contagem/ContagensSugeridas';
import { AlertasAbertos } from './pages/alerta/AlertasAbertos';
import { AlertaDetalhe } from './pages/alerta/AlertaDetalhe';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <ProtectedRoute cargos={['ADMIN', 'SUPERVISOR']}>
            <LayoutAdm />
          </ProtectedRoute>
        }
      >
        <Route index element={<Inicio />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/importacao" element={<Importacao />} />
        <Route path="/recebimento" element={<Recebimento />} />
        <Route path="/validades" element={<Validades />} />        
        <Route path="/saida" element={<Saida />} />
        <Route path="/perda" element={<Perda />} />
        <Route path="/correcao" element={<Correcao />} />
        <Route path="/contagens" element={<ContagensSugeridas />} />
        <Route path="/alertas" element={<AlertasAbertos />} />
        <Route path="/alertas/:alertaId" element={<AlertaDetalhe />} />

      </Route>
    </Routes>
  );
}