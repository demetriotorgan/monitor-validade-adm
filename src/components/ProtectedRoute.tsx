import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import type { CargoUsuario } from '../types/auth';

interface ProtectedRouteProps {
    children: ReactNode;
    cargos?: CargoUsuario[];
}

export default function ProtectedRoute({ children, cargos }: ProtectedRouteProps) {
    const { usuario, carregandoSessao, temCargo, logout } = useAuth();

    if (carregandoSessao) return <p>Carregando sessão...</p>;
    if (!usuario) return <Navigate to="/login" replace />;
    if (cargos && !temCargo(...cargos)) {
        return (
            <main>
                <h1>Monitor de Validade ADM</h1>
                <p>Você não tem permissão para acessar esta área.</p>
                <p>
                    Logado como {usuario.nome} ({usuario.cargo})
                </p>
                <button type="button" onClick={logout}>
                    Sair
                </button>
            </main>
        );
    }

    return <>{children}</>;
}