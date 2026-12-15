import { api } from './api';
import type { Categoria } from '../types/categoria';

export interface CriarCategoriaInput {
  storeId: string;
  nome: string;
  slug: string;
  antecedenciaPadraoDias?: number;
  descricao?: string;
}

export async function criarCategoria(
  dados: CriarCategoriaInput,
): Promise<Categoria> {
  const resposta = await api.post('/salvarCategory', dados);
  return resposta.data.dados;
}

export async function listarCategorias(storeId: string): Promise<Categoria[]> {
  const resposta = await api.get('/listarCategorys', {
    params: { storeId },
  });

  return resposta.data.dados;
}