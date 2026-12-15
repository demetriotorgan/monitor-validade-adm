import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './contexts/AuthContext';
import Login from './pages/Login';

function Inicio() {
  const { usuario, logout } = useAuth();

  return (
    <main>
      <h1>Monitor de Validade ADM</h1>
      <p>Logado como {usuario?.nome} ({usuario?.cargo})</p>
      <button type="button" onClick={logout}>Sair</button>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute cargos={['ADMIN', 'SUPERVISOR']}>
            <Inicio />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}