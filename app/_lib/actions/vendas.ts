'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db, connectDatabase } from '@/src/prisma/db'
import { toPlainDate } from '@/app/_lib/utils'
import { requireAdmin, getNextId } from '@/app/_lib/server-utils'
import { VendaSchema, type VendaInput } from '@/app/_lib/validations'

export type { VendaInput }

export async function getVendas() {
  await requireAdmin()
  await connectDatabase()
  const rows = (await db.orm.public.Venda.all()) as any[]
  return rows.sort((a, b) => Number(b.idVenda) - Number(a.idVenda))
}

export async function getVenda(id: number) {
  await requireAdmin()
  await connectDatabase()
  return db.orm.public.Venda.where({ idVenda: id } as any).first() as any
}

export async function getItensVenda(idVenda: number) {
  await requireAdmin()
  await connectDatabase()
  return (await db.orm.public.ItemVenda.where({ idVenda } as any).all()) as any[]
}

export async function getFuncionarios() {
  await requireAdmin()
  await connectDatabase()
  return db.orm.public.Funcionario.all() as any
}

export async function getClientes() {
  await requireAdmin()
  await connectDatabase()
  return db.orm.public.Cliente.all() as any
}

export async function getFormasPagto() {
  await requireAdmin()
  await connectDatabase()
  return db.orm.public.FormaPagto.all() as any
}

export async function getProdutos() {
  await requireAdmin()
  await connectDatabase()
  return db.orm.public.Produto.all() as any
}

function parseVenda(data: VendaInput) {
  const result = VendaSchema.safeParse(data)
  if (!result.success) {
    throw new Error(result.error.issues[0]?.message ?? 'Dados da venda inválidos')
  }
  return result.data
}

export async function createVenda(data: VendaInput) {
  await requireAdmin()
  await connectDatabase()

  const parsed = parseVenda(data)

  await db.transaction(async (tx: any) => {
    const nextId = await getNextId(tx, 'Venda')

    await tx.orm.public.Venda.create({
      idVenda: nextId,
      dataVenda: toPlainDate(parsed.dataVenda),
      produto: parsed.produto,
      quantidade: parsed.quantidade,
      preco: parsed.preco,
      totalVenda: parsed.totalVenda,
      idFormaPgto: parsed.idFormaPgto,
      idFuncionario: parsed.idFuncionario ?? null,
      idCliente: parsed.idCliente ?? null,
    } as any)

    for (const item of parsed.itens) {
      await tx.orm.public.ItemVenda.create({
        idVenda: nextId,
        idProduto: item.idProduto,
      } as any)
    }
  })

  redirect('/admin/vendas')
}

export async function updateVenda(id: number, data: VendaInput) {
  await requireAdmin()
  await connectDatabase()

  const parsed = parseVenda(data)

  await db.transaction(async (tx: any) => {
    await tx.orm.public.ItemVenda.where({ idVenda: id } as any).delete()

    await tx.orm.public.Venda.where({ idVenda: id } as any).update({
      dataVenda: toPlainDate(parsed.dataVenda),
      produto: parsed.produto,
      quantidade: parsed.quantidade,
      preco: parsed.preco,
      totalVenda: parsed.totalVenda,
      idFormaPgto: parsed.idFormaPgto,
      idFuncionario: parsed.idFuncionario ?? null,
      idCliente: parsed.idCliente ?? null,
    } as any)

    for (const item of parsed.itens) {
      await tx.orm.public.ItemVenda.create({
        idVenda: id,
        idProduto: item.idProduto,
      } as any)
    }
  })

  redirect('/admin/vendas')
}

export async function deleteVenda(id: number) {
  await requireAdmin()
  await connectDatabase()

  await db.transaction(async (tx: any) => {
    await tx.orm.public.ItemVenda.where({ idVenda: id } as any).delete()
    await tx.orm.public.Venda.where({ idVenda: id } as any).delete()
  })

  revalidatePath('/admin/vendas')
}
