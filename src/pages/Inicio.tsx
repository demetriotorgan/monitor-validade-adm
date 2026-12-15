import { useAuth } from '../contexts/AuthContext';
import { useLoja } from '../contexts/LojaContext';

export default function Inicio() {
  const { usuario } = useAuth();
  const { lojaAtual } = useLoja();

  return (
    <section>
      <h2>Olá, {usuario?.nome}</h2>
      <p>
        {lojaAtual
          ? `Acompanhe as validades de ${lojaAtual.nome}.`
          : 'Nenhuma loja permitida para este usuário.'}
      </p>
    </section>
  );
}