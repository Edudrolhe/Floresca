'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { VendaSchema, type VendaInput } from '@/src/domain/sales/schemas'
import * as saleService from '@/src/backend/services/sale.service'

export type { VendaInput }

export async function getVendas() {
  return saleService.adminListVendas()
}

export async function getVenda(id: number) {
  return saleService.adminGetVenda(id)
}

export async function getItensVenda(idVenda: number) {
  return saleService.adminGetItensVenda(idVenda)
}

export async function getFuncionarios() {
  return saleService.adminListFuncionariosLookup()
}

export async function getClientes() {
  return saleService.adminListClientes()
}

export async function getFormasPagto() {
  return saleService.adminListFormaPagto()
}

export async function getProdutos() {
  return saleService.adminListProdutosLookup()
}

function parseVenda(data: VendaInput) {
  const result = VendaSchema.safeParse(data)
  if (!result.success) {
    throw new Error(result.error.issues[0]?.message ?? 'Dados da venda inválidos')
  }
  return result.data
}

export async function createVenda(data: VendaInput) {
  const parsed = parseVenda(data)
  await saleService.adminCreateVenda(parsed)
  redirect('/admin/vendas')
}

export async function updateVenda(id: number, data: VendaInput) {
  const parsed = parseVenda(data)
  await saleService.adminUpdateVenda(id, parsed)
  redirect('/admin/vendas')
}

export async function deleteVenda(id: number) {
  await saleService.adminDeleteVenda(id)
  revalidatePath('/admin/vendas')
}
