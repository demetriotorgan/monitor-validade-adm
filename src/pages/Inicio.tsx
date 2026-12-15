import { useAuth } from '../contexts/AuthContext';
import { useLoja } from '../contexts/LojaContext';

export default function Inicio() {
  const { usuario, logout } = useAuth();
  const { lojas, lojaAtual, carregandoLojas, selecionarLoja } = useLoja();

  return (
    <main>
      <h1>Monitor de Validade ADM</h1>
      <p>Logado como {usuario?.nome} ({usuario?.cargo})</p>
      <button type="button" onClick={logout}>Sair</button>

      {carregandoLojas ? (
        <p>Carregando lojas...</p>
      ) : lojaAtual ? (
        <label>
          Loja atual
          <select
            value={lojaAtual._id}
            onChange={(e) => selecionarLoja(e.target.value)}>                
            {lojas.map((loja) => (
              <option key={loja._id} value={loja._id}>
                {loja.nome}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p>Nenhuma loja permitida para este usuário.</p>
      )}
    </main>
  );
}