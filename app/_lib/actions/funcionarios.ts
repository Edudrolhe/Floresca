'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { FuncionarioSchema, type FuncionarioInput } from '@/src/domain/employee/schemas'
import * as employeeService from '@/src/backend/services/employee.service'

export type { FuncionarioInput }

export async function getFuncionarios() {
  return employeeService.adminListFuncionarios()
}

export async function getFuncionario(id: number) {
  return employeeService.adminGetFuncionario(id)
}

export async function createFuncionario(data: FuncionarioInput) {
  const parsed = FuncionarioSchema.parse(data)
  await employeeService.adminCreateFuncionario(parsed)
  redirect('/admin/funcionarios')
}

export async function updateFuncionario(id: number, data: FuncionarioInput) {
  const parsed = FuncionarioSchema.parse(data)
  await employeeService.adminUpdateFuncionario(id, parsed)
  redirect('/admin/funcionarios')
}

export async function deleteFuncionario(id: number) {
  await employeeService.adminDeleteFuncionario(id)
  revalidatePath('/admin/funcionarios')
}
