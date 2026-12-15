import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Inicio from './pages/Inicio';
import Login from './pages/Login';
import LayoutAdm from './components/layout/LayoutAdm';
import Categorias from './pages/Categorias';
import Produtos from './pages/Produtos';
import Importacao from './pages/Importacao';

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
      </Route>
    </Routes>
  );
}