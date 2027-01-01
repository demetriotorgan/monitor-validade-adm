import { useCallback, useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { ContagemSugerida } from '../../../types/contagem';

export function useContagensSugeridas() {
    const { lojaAtual } = useLoja();
    const [sugeridas, setSugeridas] = useState<ContagemSugerida[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');

    const [quantidades, setQuantidades] = useState<Record<string, string>>({});
    const [tipos, setTipos] = useState<Record<string, 'recomendada' | 'intencional'>>({});
    const [motivos, setMotivos] = useState<Record<string, string>>({});
    const [confirmar, setConfirmar] = useState('');
    const [sucesso, setSucesso] = useState('');

    const carregar = useCallback(async () => {
        if (!lojaAtual) return;
        setCarregando(true);
        setErro('');
        try {
            const { data } = await api.get('/listarContagensSugeridas', {
                params: { storeId: lojaAtual._id },
            });
            setSugeridas(data.dados);
        } catch (error) {
            const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
            setErro(mensagem ?? 'Não foi possível carregar as contagens sugeridas.');
        } finally {
            setCarregando(false);
        }
    }, [lojaAtual]);

    useEffect(() => {
        carregar();
    }, [carregar]);

    async function registrar(sugerida: ContagemSugerida, confirmado = false) {
        if (!lojaAtual) return;
        setErro('');
        setSucesso('');
        try {
            const {data:resposta} = await api.post('/registrarContagem', {
                storeId: lojaAtual._id,
                codigoUnico: sugerida.codigoUnico,
                tipo: tipos[sugerida.batchId] ?? 'recomendada',
                motivo: motivos[sugerida.batchId],
                quantidadeContada: Number(quantidades[sugerida.batchId] ?? '0'),
                confirmarAcimaPossivel: confirmado,
                idempotenciaChave: crypto.randomUUID(),
            });
            setConfirmar('');
            setSucesso(
                `Contagem registrada: ${sugerida.produtoNome} · esperança anterior ${resposta.dados.esperancaAnteriorSnapshot} · contado ${resposta.dados.quantidadeContada} · divergência ${resposta.dados.divergencia}`
            );
            setQuantidades((anterior) => ({ ...anterior, [sugerida.batchId]: '' }));
            carregar();
        } catch (error) {
            const dados = (error as { response?: { data?: { erro?: string; codigo?: string } } }).response?.data;
            if (dados?.codigo === 'CONTAGEM_ACIMA_POSSIVEL_CONFIRMAR') setConfirmar(sugerida.batchId);
            setErro(dados?.erro ?? 'Não foi possível registrar a contagem.');
        }
    }

    return {
        sugeridas,
        carregando,
        erro,
        carregar,
        registrar,
        quantidades,
        tipos,
        motivos,
        confirmar,
        sucesso,
        setQuantidades,
        setTipos,
        setMotivos,
    };
}