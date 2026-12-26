import { Barcode, Bell, Bluetooth, CalendarDays, Package, Printer, Search, Store, Trash2, Warehouse } from 'lucide-react';
import { useLotes } from './hooks/useLotes';
import { formatarDataCivil } from '../../utils/data';

import './Validades.css';

export function Validades() {
    const { lotes, buscaCodigo, setBuscaCodigo, carregando, erro, imprimirEtiqueta, imprimirBluetooth, excluirLote, derivadosPorLote } = useLotes();

    return (
        <section className="validades">
            <header className="validades-cabecalho">
                <h1>Validades</h1>
                <p>Lotes registrados na loja, ordenados pela validade.</p>
            </header>

            <div className="validades-busca">
                <Search size={18} />
                <input
                    className="formulario-input"
                    placeholder="Buscar por lote, produto ou código único"
                    value={buscaCodigo}
                    onChange={(e) => setBuscaCodigo(e.target.value)}
                />
            </div>

            {erro && <p className="mensagem mensagem--erro">{erro}</p>}
            {carregando && <p>Carregando lotes...</p>}
            {!carregando && !erro && lotes.length === 0 && (
                <p>Nenhum lote encontrado nesta loja.</p>
            )}

            <div className="validades-grade">
                {lotes.map((lote) => (
                    <article key={lote._id} className="validades-cartao">
                        <h2>{lote.produtoNome}</h2>
                        <p className="validades-destaque">
                            <Package size={18} /> Lote {lote.lote}
                        </p>
                        <p className="validades-destaque">
                            <CalendarDays size={18} /> Validade {formatarDataCivil(lote.validade)}
                            <button
                                type="button"
                                className="validades-excluir"
                                title="Excluir lote para correção"
                                onClick={() => excluirLote(lote)}
                            >
                                <Trash2 size={16} />
                            </button>
                        </p>
                        <p>
                            {lote.quantidadeRecebida} {lote.unidadeControleSnapshot} · valor do lote{' '}
                            {lote.valorLote.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </p>
                        <p className="validades-alerta">
                            <Bell size={16} /> Alerta {lote.antecedenciaDiasSnapshot} dias antes
                        </p>
                        {derivadosPorLote[lote._id] && (
                            <>
                                <p>
                                    <Warehouse size={16} /> Quantidade atual {derivadosPorLote[lote._id].quantidadeAtual} {lote.unidadeControleSnapshot}
                                    {derivadosPorLote[lote._id].zeroEmEstoque ? ' · zero em estoque' : ''}
                                </p>
                                <p>
                                    <Store size={16} /> Esperança {derivadosPorLote[lote._id].esperancaAcumulada} · Perda {derivadosPorLote[lote._id].perdaAcumulada} · Incerteza {derivadosPorLote[lote._id].incerteza} ({(derivadosPorLote[lote._id].incertezaRelativa * 100).toFixed(0)}%)
                                </p>
                            </>
                        )}
                        <p className="validades-codigo">
                            <Barcode size={20} /> {lote.codigoUnico}
                        </p>
                        <button type="button" className="btn-submit" onClick={() => imprimirEtiqueta(lote)}>
                            <Printer size={16} /> Imprimir etiqueta
                        </button>
                        <button type="button" className="btn-submit" onClick={() => imprimirBluetooth(lote)}>
                            <Bluetooth size={16} /> Imprimir Bluetooth
                        </button>
                    </article>
                ))}
            </div>
        </section>
    );
}