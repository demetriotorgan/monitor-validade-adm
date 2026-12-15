import './BarraProgresso.css';

export type VarianteProgresso =
  | 'sucesso'
  | 'alerta'
  | 'vence-hoje'
  | 'vencido'
  | 'primaria';

interface BarraProgressoProps {
  percentual: number;
  variante?: VarianteProgresso;
  rotulo?: string;
}

export default function BarraProgresso({
  percentual,
  variante = 'primaria',
  rotulo,
}: BarraProgressoProps) {
  const percentualLimitado = Math.min(100, Math.max(0, percentual));

  return (
    <div
      className="barra-progresso"
      role="progressbar"
      aria-valuenow={percentualLimitado}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={rotulo}
    >
      <div
        className={`barra-progresso-preenchimento barra-progresso-preenchimento--${variante}`}
        style={{ width: `${percentualLimitado}%` }}
      />
    </div>
  );
}