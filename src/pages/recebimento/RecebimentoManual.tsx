import { CheckCircle2, PackagePlus, Search } from 'lucide-react';
import { useRecebimentoManual } from './hooks/useRecebimentoManual';
import type { OrigemLote } from '../../types/recebimento';
import './RecebimentoManual.css';
import { formatarDataCivil } from '../../utils/data';

export function RecebimentoManual() {
  const {
    origemLote,
    trocarOrigem,
    codigo,
    trocarCodigo,
    produto,
    buscandoProduto,
    produtoNaoEncontrado,
    buscarProduto,
    lote,
    setLote,
    validade,
    setValidade,
    quantidade,
    setQuantidade,
    valorUnitario,
    setValorUnitario,
    registrando,
    loteRegistrado,
    erro,
    registrar,
  } = useRecebimentoManual();

  const ehFornecedor = origemLote === 'fornecedor';

  return (
    <section className="recebimento-manual">
      <header className="recebimento-manual-cabecalho">
        <h3>Registro manual de lote</h3>
        <p>
          Um lote por vez: fornecedor por código de barras ou fatiado da loja
          por PLU. Busque o produto no cadastro-base e confirme antes de
          registrar.
        </p>
      </header>

      <div className="formulario-form recebimento-manual-formulario">
        <div className="formulario-group">
          <label className="formulario-label" htmlFor="origem-lote">
            Origem do lote
          </label>
          <select
            id="origem-lote"
            className="formulario-input"
            value={origemLote}
            onChange={(e) => trocarOrigem(e.target.value as OrigemLote)}
            disabled={registrando}
          >
            <option value="fornecedor">Fornecedor</option>
            <option value="producao_loja">Fatiado da loja</option>
          </select>
        </div>

        <div className="formulario-group">
          <label className="formulario-label" htmlFor="codigo-produto">
            {ehFornecedor ? 'Código de barras' : 'Código de balança PLU'}
          </label>
          <div className="recebimento-manual-busca">
            <input
              id="codigo-produto"
              className="formulario-input"
              value={codigo}
              onChange={(e) => trocarCodigo(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  buscarProduto();
                }
              }}
              placeholder={ehFornecedor ? 'Ex.: 7893000000028' : 'Ex.: 6001'}
              disabled={registrando}
            />
            <button
              type="button"
              className="recebimento-manual-buscar"
              onClick={buscarProduto}
              disabled={!codigo.trim() || buscandoProduto || registrando}
            >
              <Search size={18} />
              {buscandoProduto ? 'Buscando...' : 'Buscar produto'}
            </button>
          </div>
        </div>

        {produto && (
          <div className="recebimento-manual-produto">
            <p className="recebimento-manual-produto-nome">{produto.nome}</p>
            <p>
              {produto.categoriaNome} · unidade {produto.unidadeControle} ·{' '}
              {produto.codigoBarras
                ? `código ${produto.codigoBarras}`
                : `PLU ${produto.codigoBalancaPlu}`}
            </p>
            <p>O lote e a validade novos serão vinculados a este produto.</p>
          </div>
        )}

        {produtoNaoEncontrado && (
          <p className="mensagem mensagem--erro">
            Produto não está no cadastro-base desta loja. Cadastre o produto
            antes de registrar o lote.
          </p>
        )}

        <div className="recebimento-manual-linha">
          <div className="formulario-group">
            <label className="formulario-label" htmlFor="lote">
              Lote
            </label>
            <input
              id="lote"
              className="formulario-input"
              value={lote}
              onChange={(e) => setLote(e.target.value)}
              placeholder={ehFornecedor ? 'Ex.: PRES-003' : 'Ex.: MUS-FAT-003'}
              disabled={registrando}
            />
          </div>

          <div className="formulario-group">
            <label className="formulario-label" htmlFor="validade">
              Validade
            </label>
            <input
              id="validade"
              className="formulario-input"
              value={validade}
              onChange={(e) => setValidade(e.target.value)}
              placeholder="DD/MM/AAAA"
              disabled={registrando}
            />
          </div>
        </div>

        <div className="recebimento-manual-linha">
          <div className="formulario-group">
            <label className="formulario-label" htmlFor="quantidade">
              Quantidade
            </label>
            <input
              id="quantidade"
              className="formulario-input"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              placeholder="Ex.: 15"
              inputMode="decimal"
              disabled={registrando}
            />
          </div>

          <div className="formulario-group">
            <label className="formulario-label" htmlFor="valor-unitario">
              {ehFornecedor ? 'Custo unitário' : 'Preço da etiqueta'}
            </label>
            <input
              id="valor-unitario"
              className="formulario-input"
              value={valorUnitario}
              onChange={(e) => setValorUnitario(e.target.value)}
              placeholder="Ex.: 9,50"
              inputMode="decimal"
              disabled={registrando}
            />
          </div>
        </div>

        {erro && <p className="mensagem mensagem--erro">{erro}</p>}

        <button
          type="button"
          className="btn-submit"
          onClick={registrar}
          disabled={registrando || !produto}
        >
          <PackagePlus size={18} />
          {registrando ? 'Registrando...' : 'Registrar lote'}
        </button>

        {loteRegistrado && (
          <div className="recebimento-manual-sucesso">
            <p className="recebimento-manual-sucesso-titulo">
              <CheckCircle2 size={18} />
              Lote {loteRegistrado.lote} registrado
            </p>
            <p>
              Validade {formatarDataCivil(loteRegistrado.validade)} ·{' '}
              {loteRegistrado.quantidadeRecebida}{' '}
              {loteRegistrado.unidadeControleSnapshot} · valor do lote R${' '}
              {loteRegistrado.valorLote.toFixed(2).replace('.', ',')} · alerta{' '}
              {loteRegistrado.antecedenciaDiasSnapshot} dias antes
            </p>
          </div>
        )}
      </div>
    </section>
  );
}