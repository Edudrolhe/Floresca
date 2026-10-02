import { db, connectDatabase } from '@/src/backend/db/client'
import { getNextId } from '@/src/backend/db/id-generator'
import { toPlainDate } from '@/src/domain/shared/date'
import type { FuncionarioInput } from '@/src/domain/employee/schemas'

export async function listFuncionarios() {
  await connectDatabase()
  return db.orm.public.Funcionario.all()
}

export async function getFuncionarioById(id: number) {
  await connectDatabase()
  return db.orm.public.Funcionario.where({ idFuncionario: id }).first()
}

export async function createFuncionario(data: FuncionarioInput) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    const nextId = await getNextId(tx, 'Funcionario')

    await tx.orm.public.Funcionario.create({
      idFuncionario: nextId,
      nome: data.nome,
      cpf: data.cpf,
      telefone: data.telefone,
      email: data.email,
      dataAdmissao: toPlainDate(data.dataAdmissao),
      salario: data.salario,
    } as any)
  })
}

export async function updateFuncionario(id: number, data: FuncionarioInput) {
  await connectDatabase()

  await db.orm.public.Funcionario.where({ idFuncionario: id }).update({
    nome: data.nome,
    cpf: data.cpf,
    telefone: data.telefone,
    email: data.email,
    dataAdmissao: toPlainDate(data.dataAdmissao),
    salario: data.salario,
  } as any)
}

export async function deleteFuncionario(id: number) {
  await connectDatabase()

  await db.orm.public.Funcionario.where({ idFuncionario: id }).delete()
}
