import { useLoja } from '../../contexts/LojaContext';

export default function SeletorLoja() {
  const { lojas, lojaAtual, carregandoLojas, selecionarLoja } = useLoja();

  if (carregandoLojas) {
    return <p className="topbar-loja-estado">Carregando lojas...</p>;
  }

  if (!lojaAtual) {
    return <p className="topbar-loja-estado">Nenhuma loja permitida</p>;
  }

  return (
    <label className="seletor-loja">
      Loja atual
      <select
        value={lojaAtual._id}
        onChange={(e) => selecionarLoja(e.target.value)}
      >
        {lojas.map((loja) => (
          <option key={loja._id} value={loja._id}>
            {loja.nome}
          </option>
        ))}
      </select>
    </label>
  );
}