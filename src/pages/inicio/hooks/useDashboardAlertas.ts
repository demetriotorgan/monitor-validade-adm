import { useCallback, useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { useLoja } from '../../../contexts/LojaContext';
import type { AlertaAberto } from '../../../types/alerta';

export function useDashboardAlertas() {
    const { lojaAtual } = useLoja();
    const [prioritarios, setPrioritarios] = useState<AlertaAberto[]>([]);
    const [encerrados, setEncerrados] = useState<AlertaAberto[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');

    const carregar = useCallback(async () => {
        if (!lojaAtual) return;
        setCarregando(true);
        setErro('');
        try {
            const [abertos, fechados] = await Promise.all([
                api.get('/listarAlertasAbertos', { params: { storeId: lojaAtual._id } }),
                api.get('/listarAlertasEncerrados', {
                    params: { storeId: lojaAtual._id, limite: 5 },
                }),
            ]);
            setPrioritarios((abertos.data.dados as AlertaAberto[]).slice(0, 3));
            setEncerrados(fechados.data.dados);
        } catch (error) {
            const mensagem = (error as { response?: { data?: { erro?: string } } }).response?.data?.erro;
            setErro(mensagem ?? 'Não foi possível carregar os alertas do Dashboard.');
        } finally {
            setCarregando(false);
        }
    }, [lojaAtual]);

    useEffect(() => {
        carregar();
    }, [carregar]);

    return { prioritarios, encerrados, carregando, erro };
}