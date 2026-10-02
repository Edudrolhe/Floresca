import { requireAdmin } from '@/src/backend/auth/require-admin'
import * as employeeRepo from '@/src/backend/repos/employee.repo'
import * as saleRepo from '@/src/backend/repos/sale.repo'
import type { FuncionarioInput } from '@/src/domain/employee/schemas'

export async function adminListFuncionarios() {
  await requireAdmin()
  return employeeRepo.listFuncionarios()
}

export async function adminGetFuncionario(id: number) {
  await requireAdmin()
  return employeeRepo.getFuncionarioById(id)
}

export async function adminCreateFuncionario(data: FuncionarioInput) {
  await requireAdmin()
  await employeeRepo.createFuncionario(data)
}

export async function adminUpdateFuncionario(id: number, data: FuncionarioInput) {
  await requireAdmin()
  await employeeRepo.updateFuncionario(id, data)
}

export async function adminDeleteFuncionario(id: number) {
  await requireAdmin()
  await saleRepo.deleteVendasByFuncionario(id)
  await employeeRepo.deleteFuncionario(id)
}
