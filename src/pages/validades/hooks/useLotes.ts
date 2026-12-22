import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { DerivadosLote, Lote } from '../../../types/lote';
import { imprimirEtiquetaBluetooth } from '../../../utils/imprimirEtiquetaBluetooth';

export function useLotes() {
    const { lojaAtual } = useLoja();
    const [lotes, setLotes] = useState<Lote[]>([]);
    const [buscaCodigo, setBuscaCodigo] = useState('');
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');

    const [derivadosPorLote, setDerivadosPorLote] = useState<Record<string, DerivadosLote>>({});

    useEffect(() => {
        if (!lojaAtual) return;
        const timer = setTimeout(async () => {
            setCarregando(true);
            setErro('');
            try {
                const texto = buscaCodigo.trim();
                const codigoCompleto = /^MV1-[A-Z2-9]{8}$/i.test(texto);
                const { data } = await api.get('/listarBatches', {
                    params: {
                        storeId: lojaAtual._id,
                        codigoUnico: codigoCompleto ? texto.toUpperCase() : undefined,
                        busca: !codigoCompleto && texto ? texto : undefined,
                    },
                });
                setLotes(data.dados);
                setCarregando(false)
                
                const lotesListados: Lote[] = data.dados;
                const derivados = await Promise.all(
                    lotesListados.map(async (lote) => {
                        try {
                            const resposta = await api.get('/consultarDerivados', {
                                params: { storeId: lojaAtual._id, codigoUnico: lote.codigoUnico },
                            });
                            return [lote._id, resposta.data.dados as DerivadosLote] as const;
                        } catch {
                            return null;
                        }
                    })
                );
                setDerivadosPorLote(Object.fromEntries(derivados.filter(Boolean) as [string, DerivadosLote][]));
            } catch (error) {
                const mensagem = (error as { response?: { data?: { erro?: string } } })
                    .response?.data?.erro;
                setErro(mensagem ?? 'Não foi possível listar os lotes desta loja.');
            } finally {
                setCarregando(false);
            }
        }, 400);
        return () => clearTimeout(timer);
    }, [lojaAtual, buscaCodigo]);

    async function imprimirEtiqueta(lote: Lote) {
        if (!lojaAtual) return;
        try {
            const { data } = await api.get(`/batches/${lote._id}/etiqueta.pdf`, {
                params: { storeId: lojaAtual._id },
                responseType: 'blob',
            });
            const url = URL.createObjectURL(data);
            window.open(url, '_blank');
        } catch (error) {
            const mensagem = (error as { response?: { data?: { erro?: string } } })
                .response?.data?.erro;
            setErro(mensagem ?? 'Não foi possível gerar a etiqueta.');
        }
    };

    async function imprimirBluetooth(lote: Lote) {
        try {
            await imprimirEtiquetaBluetooth(lote);
        } catch (error) {
            setErro(error instanceof Error ? error.message : 'Falha ao imprimir via Bluetooth.');
        }
    };

    async function excluirLote(lote: Lote) {
        if (!lojaAtual) return;
        const confirmado = window.confirm(
            `Deseja realmente excluir este registro de validade?`,
        );
        if (!confirmado) return;
        try {
            await api.delete(`/batches/${lote._id}`, {
                params: { storeId: lojaAtual._id },
            });
            setLotes((atuais) => atuais.filter((item) => item._id !== lote._id));
        } catch (error) {
            const mensagem = (error as { response?: { data?: { erro?: string } } })
                .response?.data?.erro;
            setErro(mensagem ?? 'Não foi possível excluir o lote.');
        }
    };


    return {
        lotes,
        buscaCodigo,
        setBuscaCodigo,
        carregando,
        erro,
        imprimirEtiqueta,
        imprimirBluetooth,
        excluirLote,
        derivadosPorLote
    };
}