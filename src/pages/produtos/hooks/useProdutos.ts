import { useEffect, useState, type FormEvent } from 'react';
import { useLoja } from '../../../contexts/LojaContext';
import { api } from '../../../services/api';
import type { Categoria } from '../../../types/categoria';
import type {
    AtualizarProdutoInput,
    CriarProdutoInput,
    ListarProdutosResposta,
    Paginacao,
    Produto,
} from '../../../types/produto';

export type FiltroStatusProduto = 'todos' | 'ativos' | 'inativos';
export type TipoBuscaProduto = 'nome' | 'codigoBarras' | 'codigoBalancaPlu';

const PAGINACAO_INICIAL: Paginacao = {
    pagina: 1,
    limite: 20,
    total: 0,
    totalPaginas: 1,
    temAnterior: false,
    temProxima: false,
};

export function useProdutos() {
    const { lojaAtual, carregandoLojas } = useLoja();

    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [paginacao, setPaginacao] = useState<Paginacao>(PAGINACAO_INICIAL);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');

    const [busca, setBusca] = useState('');
    const [buscaAplicada, setBuscaAplicada] = useState('');
    const [pagina, setPagina] = useState(1);
    const [limite, setLimite] = useState(20);

    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [nome, setNome] = useState('');
    const [categoriaId, setCategoriaId] = useState('');
    const [unidadeControle, setUnidadeControle] = useState('unidade');
    const [codigoBarras, setCodigoBarras] = useState('');
    const [codigoBalancaPlu, setCodigoBalancaPlu] = useState('');
    const [vidaUtilTipica, setVidaUtilTipica] = useState('');
    const [antecedencia, setAntecedencia] = useState('');
    const [salvando, setSalvando] = useState(false);

    const [produtoEditando, setProdutoEditando] = useState<Produto | null>(null);
    const [editando, setEditando] = useState(false);

    const [filtroStatus, setFiltroStatus] =
        useState<FiltroStatusProduto>('todos');

    const [tipoBusca, setTipoBusca] = useState<TipoBuscaProduto>('nome');
    const [categoriaFiltroId, setCategoriaFiltroId] = useState('');

    useEffect(() => {
        const temporizador = setTimeout(() => {
            setBuscaAplicada(busca.trim());
            setPagina(1);
        }, 400);

        return () => clearTimeout(temporizador);
    }, [busca]);

    useEffect(() => {
        setPagina(1);
    }, [lojaAtual]);

    useEffect(() => {
        async function carregarCategorias() {
            if (!lojaAtual) {
                setCategorias([]);
                setCategoriaId('');
                return;
            }

            try {
                const resposta = await api.get('/listarCategorys', {
                    params: { storeId: lojaAtual._id },
                });
                const dados: Categoria[] = resposta.data.dados;
                setCategorias(dados);
                setCategoriaId((atual) => atual || dados[0]?._id || '');
            } catch {
                setErro('Não foi possível carregar as categorias.');
            }
        }

        void carregarCategorias();
    }, [lojaAtual]);

    useEffect(() => {
        setPagina(1);
        setBusca('');
        setBuscaAplicada('');
        setTipoBusca('nome');
        setFiltroStatus('todos');
        setCategoriaFiltroId('');
    }, [lojaAtual]);

    function trocarCategoriaFiltro(novaCategoriaId: string) {
        setCategoriaFiltroId(novaCategoriaId);
        setPagina(1);
    }

    useEffect(() => {
        async function carregar() {
            if (!lojaAtual) {
                setProdutos([]);
                setPaginacao(PAGINACAO_INICIAL);
                return;
            }

            setCarregando(true);
            setErro('');

            try {
                const resposta = await api.get<ListarProdutosResposta>(
                    '/listarProducts',
                    {
                        params: {
                            storeId: lojaAtual._id,
                            pagina,
                            limite,
                            busca:
                                tipoBusca === 'nome' ? buscaAplicada || undefined : undefined,
                            codigoBarras:
                                tipoBusca === 'codigoBarras'
                                    ? buscaAplicada || undefined
                                    : undefined,
                            codigoBalancaPlu:
                                tipoBusca === 'codigoBalancaPlu'
                                    ? buscaAplicada || undefined
                                    : undefined,
                            categoriaId: categoriaFiltroId || undefined,
                            ativo:
                                filtroStatus === 'todos'
                                    ? 'todos'
                                    : filtroStatus === 'ativos'
                                        ? true
                                        : false,
                        },
                    },
                );

                setProdutos(resposta.data.dados);
                setPaginacao(resposta.data.paginacao);
            } catch {
                setErro('Não foi possível carregar os produtos.');
            } finally {
                setCarregando(false);
            }
        }
        void carregar();
    }, [lojaAtual, pagina, limite, buscaAplicada, tipoBusca, filtroStatus, categoriaFiltroId]);

    function trocarTipoBusca(novoTipo: TipoBuscaProduto) {
        setTipoBusca(novoTipo);
        setPagina(1);
    }

    function trocarFiltroStatus(novoFiltro: FiltroStatusProduto) {
        setFiltroStatus(novoFiltro);
        setPagina(1);
    }

    async function reativarProduto(produto: Produto) {
        if (!lojaAtual) return;

        setErro('');
        setSucesso('');

        try {
            await api.patch(`/atualizarProduct/${produto._id}`, {
                storeId: lojaAtual._id,
                ativo: true,
            });
            setSucesso(`Produto "${produto.nome}" reativado.`);
            setPagina(1);
            setBusca('');
            setBuscaAplicada('');
        } catch {
            setErro('Não foi possível reativar o produto.');
        }
    }

    async function aoSalvar(evento: FormEvent) {
        evento.preventDefault();
        if (!lojaAtual) return;

        if (!codigoBarras.trim() && !codigoBalancaPlu.trim()) {
            setErro('Informe código de barras ou código de balança PLU.');
            return;
        }

        setSalvando(true);
        setErro('');
        setSucesso('');

        const dados: CriarProdutoInput = {
            storeId: lojaAtual._id,
            categoriaId,
            nome: nome.trim(),
            unidadeControle: unidadeControle.trim(),
            codigoBarras: codigoBarras.trim() || undefined,
            codigoBalancaPlu: codigoBalancaPlu.trim() || undefined,
            vidaUtilTipicaDias: vidaUtilTipica ? Number(vidaUtilTipica) : undefined,
            antecedenciaPadraoDias: antecedencia ? Number(antecedencia) : undefined,
        };

        try {
            await api.post('/salvarProduct', dados);

            setNome('');
            setCodigoBarras('');
            setCodigoBalancaPlu('');
            setVidaUtilTipica('');
            setAntecedencia('');
            setSucesso(`Produto "${dados.nome}" criado.`);
            setPagina(1);
            setBusca('');
            setBuscaAplicada('');
        } catch (e) {
            const mensagem =
                (e as { response?: { data?: { erro?: string } } })?.response
                    ?.data?.erro;
            setErro(
                mensagem ||
                'Não foi possível criar o produto. Confira categoria, identidade e duplicidade na loja.',
            );
        } finally {
            setSalvando(false);
        }
    };

    function iniciarEdicao(produto: Produto) {
        if (!produto.ativo) return;

        setProdutoEditando(produto);
        setNome(produto.nome);
        setCategoriaId(produto.categoriaId);
        setUnidadeControle(produto.unidadeControle);
        setCodigoBarras(produto.codigoBarras ?? '');
        setCodigoBalancaPlu(produto.codigoBalancaPlu ?? '');
        setVidaUtilTipica(
            produto.vidaUtilTipicaDias ? String(produto.vidaUtilTipicaDias) : '',
        );
        setAntecedencia(
            produto.antecedenciaPadraoDias
                ? String(produto.antecedenciaPadraoDias)
                : '',
        );
        setErro('');
        setSucesso('');
    }

    function cancelarEdicao() {
        setProdutoEditando(null);
        setNome('');
        setCodigoBarras('');
        setCodigoBalancaPlu('');
        setVidaUtilTipica('');
        setAntecedencia('');
        setUnidadeControle('unidade');
    }

    async function aoSalvarEdicao(evento: FormEvent) {
        evento.preventDefault();
        if (!lojaAtual || !produtoEditando) return;

        if (!codigoBarras.trim() && !codigoBalancaPlu.trim()) {
            setErro('Informe código de barras ou código de balança PLU.');
            return;
        }

        setEditando(true);
        setErro('');
        setSucesso('');

        const dados: AtualizarProdutoInput = {
            storeId: lojaAtual._id,
            categoriaId,
            nome: nome.trim(),
            unidadeControle: unidadeControle.trim(),
            codigoBarras: codigoBarras.trim() || null,
            codigoBalancaPlu: codigoBalancaPlu.trim() || null,
            vidaUtilTipicaDias: vidaUtilTipica ? Number(vidaUtilTipica) : null,
            antecedenciaPadraoDias: antecedencia ? Number(antecedencia) : null,
        };

        try {
            await api.patch(`/atualizarProduct/${produtoEditando._id}`, dados);
            setSucesso(`Produto "${dados.nome}" atualizado.`);
            cancelarEdicao();
            setPagina(1);
            setBusca('');
            setBuscaAplicada('');
        } catch (e) {
            const mensagem =
                (e as { response?: { data?: { erro?: string } } })?.response
                    ?.data?.erro;
            setErro(
                mensagem ||
                'Não foi possível atualizar o produto. Confira categoria, identidade e duplicidade na loja.',
            );
        } finally {
            setEditando(false);
        }
    }

    async function inativarProduto(produto: Produto) {
        if (!lojaAtual) return;

        setErro('');
        setSucesso('');

        try {
            await api.patch(`/inativarProduct/${produto._id}`, {
                storeId: lojaAtual._id,
            });
            setSucesso(`Produto "${produto.nome}" inativado.`);
            if (produtoEditando?._id === produto._id) {
                cancelarEdicao();
            }
            setPagina(1);
            setBusca('');
            setBuscaAplicada('');
        } catch {
            setErro('Não foi possível inativar o produto.');
        }
    }

    function paginaAnterior() {
        setPagina((atual) => Math.max(1, atual - 1));
    }

    function proximaPagina() {
        setPagina((atual) => Math.min(paginacao.totalPaginas, atual + 1));
    }

    function trocarLimite(novoLimite: number) {
        setLimite(novoLimite);
        setPagina(1);
    }

    function limparBusca() {
        setBusca('');
    }

    return {
        lojaAtual,
        carregandoLojas,
        produtos,
        paginacao,
        carregando,
        erro,
        sucesso,
        busca,
        setBusca,
        limparBusca,
        paginaAnterior,
        proximaPagina,
        trocarLimite,
        categorias,
        nome,
        setNome,
        categoriaId,
        setCategoriaId,
        unidadeControle,
        setUnidadeControle,
        codigoBarras,
        setCodigoBarras,
        codigoBalancaPlu,
        setCodigoBalancaPlu,
        vidaUtilTipica,
        setVidaUtilTipica,
        antecedencia,
        setAntecedencia,
        salvando,
        aoSalvar,
        produtoEditando,
        editando,
        iniciarEdicao,
        cancelarEdicao,
        aoSalvarEdicao,
        inativarProduto,
        filtroStatus,
        trocarFiltroStatus,
        reativarProduto,
        tipoBusca,
        trocarTipoBusca,
        categoriaFiltroId,
        trocarCategoriaFiltro,
    };
}