import { requireAdmin } from '@/src/backend/auth/require-admin'
import * as saleRepo from '@/src/backend/repos/sale.repo'
import * as productRepo from '@/src/backend/repos/product.repo'
import * as employeeRepo from '@/src/backend/repos/employee.repo'
import type { VendaInput } from '@/src/domain/sales/schemas'

export async function adminListVendas() {
  await requireAdmin()
  return saleRepo.listVendas()
}

export async function adminGetVenda(id: number) {
  await requireAdmin()
  return saleRepo.getVendaById(id)
}

export async function adminGetItensVenda(idVenda: number) {
  await requireAdmin()
  return saleRepo.getItensVenda(idVenda)
}

export async function adminListFormaPagto() {
  await requireAdmin()
  return saleRepo.listFormasPagto()
}

export async function adminListClientes() {
  await requireAdmin()
  return saleRepo.listClientes()
}

export async function adminListFuncionariosLookup() {
  await requireAdmin()
  return employeeRepo.listFuncionarios()
}

export async function adminListProdutosLookup() {
  await requireAdmin()
  return productRepo.listProducts()
}

export async function adminCreateVenda(data: VendaInput) {
  await requireAdmin()
  await saleRepo.createVendaWithItems(data)
}

export async function adminUpdateVenda(id: number, data: VendaInput) {
  await requireAdmin()
  await saleRepo.updateVendaWithItems(id, data)
}

export async function adminDeleteVenda(id: number) {
  await requireAdmin()
  await saleRepo.deleteVendaWithItems(id)
}
