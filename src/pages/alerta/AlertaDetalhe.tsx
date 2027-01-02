import './Alerta.css';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, TriangleAlert } from 'lucide-react';
import { useAlertaDetalhe } from './hooks/useAlertaDetalhe';
import { ProgressoAlerta } from '../../components/alerta/ProgressoAlerta';
import { useAuth } from '../../contexts/AuthContext';

import { ResumoAlerta } from './components/ResumoAlerta';
import { HistoricoAcoes } from './components/HistoricoAcoes';
import { FormularioAcao, TIPOS_ACAO } from './components/FormularioAcao';
import { FormularioEncerramento } from './components/FormularioEncerramento';
import { useEffect } from 'react';
import { FormularioContagem, FormularioPerda } from './components/FormularioContagemPerda';

export function AlertaDetalhe() {
    const { alertaId } = useParams();
    const { detalhe, carregando, erro, enviando, registrarAcao, encerrar, registrarContagem, registrarPerda } =
        useAlertaDetalhe(alertaId);

    const { usuario } = useAuth();

    useEffect(() => {
        if (erro) {
            document
                .querySelector('.layout-adm-conteudo')
                ?.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [erro]);

    if (carregando) return <p>Carregando alerta...</p>;
    if (!detalhe) {
        return (
            <div className="alerta-pagina">
                {erro && <p className="alerta-erro">{erro}</p>}
                <Link to="/alertas">Voltar para Alertas</Link>
            </div>
        );
    }

    const aberto = detalhe.fase !== 'encerrado';
    const souResponsavel =
        !!usuario && detalhe.responsavelId === usuario._id;
    const tiposDisponiveis = TIPOS_ACAO.filter(
        (tipo) => tipo.valor !== 'assumiu' || !souResponsavel,
    );

    return (
        <div className="alerta-pagina">
            <Link to="/alertas" className="alerta-voltar">
                <ArrowLeft size={16} /> Alertas
            </Link>
            <h1>{detalhe.produtoNome}</h1>
            <ProgressoAlerta fase={detalhe.fase} />
            {erro && (
                <p className="alerta-erro">
                    <TriangleAlert size={18} /> {erro}
                </p>
            )}

            <ResumoAlerta detalhe={detalhe} />

            <HistoricoAcoes acoes={detalhe.acoes} />

            {aberto && (
                <>
                    <FormularioAcao
                        tiposDisponiveis={tiposDisponiveis}
                        enviando={enviando}
                        onRegistrar={registrarAcao}
                    />
                    <FormularioContagem enviando={enviando} onRegistrar={registrarContagem} />
                    <FormularioPerda enviando={enviando} onRegistrar={registrarPerda} />
                    <FormularioEncerramento enviando={enviando} onEncerrar={encerrar} />
                </>
            )}
        </div>
    );
}