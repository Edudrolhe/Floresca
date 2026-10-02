import { db, connectDatabase } from '@/src/backend/db/client'
import { getNextId } from '@/src/backend/db/id-generator'
import { toPlainDate } from '@/src/domain/shared/date'
import type { VendaInput, VendaStatus } from '@/src/domain/sales/schemas'

export async function listVendas() {
  await connectDatabase()
  const rows = await db.orm.public.Venda.all()
  return [...rows].sort((a, b) => Number(b.idVenda) - Number(a.idVenda))
}

export async function getVendaById(id: number) {
  await connectDatabase()
  return db.orm.public.Venda.where({ idVenda: id }).first()
}

export async function getItensVenda(idVenda: number) {
  await connectDatabase()
  return db.orm.public.ItemVenda.where({ idVenda }).all()
}

export async function listClientes() {
  await connectDatabase()
  return db.orm.public.Cliente.all()
}

export async function listFormasPagto() {
  await connectDatabase()
  return db.orm.public.FormaPagto.all()
}

export async function createVendaWithItems(data: VendaInput) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    const nextId = await getNextId(tx, 'Venda')

    await tx.orm.public.Venda.create({
      idVenda: nextId,
      dataVenda: toPlainDate(data.dataVenda),
      produto: data.produto,
      quantidade: data.quantidade,
      preco: data.preco,
      totalVenda: data.totalVenda,
      idFormaPgto: data.idFormaPgto,
      idFuncionario: data.idFuncionario ?? null,
      idCliente: data.idCliente ?? null,
    } as any)

    for (const item of data.itens) {
      await tx.orm.public.ItemVenda.create({
        idVenda: nextId,
        idProduto: item.idProduto,
      } as any)
    }
  })
}

export async function updateVendaWithItems(id: number, data: VendaInput) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    await tx.orm.public.ItemVenda.where({ idVenda: id }).delete()

    await tx.orm.public.Venda.where({ idVenda: id }).update({
      dataVenda: toPlainDate(data.dataVenda),
      produto: data.produto,
      quantidade: data.quantidade,
      preco: data.preco,
      totalVenda: data.totalVenda,
      idFormaPgto: data.idFormaPgto,
      idFuncionario: data.idFuncionario ?? null,
      idCliente: data.idCliente ?? null,
    } as any)

    for (const item of data.itens) {
      await tx.orm.public.ItemVenda.create({
        idVenda: id,
        idProduto: item.idProduto,
      } as any)
    }
  })
}

export async function deleteVendaWithItems(id: number) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    await tx.orm.public.ItemVenda.where({ idVenda: id }).delete()
    await tx.orm.public.Venda.where({ idVenda: id }).delete()
  })
}

export async function deleteVendasByFuncionario(funcionarioId: number) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    const vendas = await tx.orm.public.Venda.where({ idFuncionario: funcionarioId }).all()
    for (const venda of vendas) {
      await tx.orm.public.ItemVenda.where({ idVenda: venda.idVenda }).delete()
    }
    await tx.orm.public.Venda.where({ idFuncionario: funcionarioId }).delete()
  })
}

export async function createCheckoutVenda(params: {
  produto: string
  quantidade: number
  preco: number
  totalVenda: number
  idFormaPgto: number
  dadosCliente: string
  itemProdutoIds: number[]
}): Promise<number> {
  await connectDatabase()

  return db.transaction(async (tx) => {
    const nextId = await getNextId(tx, 'Venda')

    await tx.orm.public.Venda.create({
      idVenda: nextId,
      dataVenda: toPlainDate(new Date().toISOString().split('T')[0]),
      produto: params.produto,
      quantidade: params.quantidade,
      preco: params.preco,
      totalVenda: params.totalVenda,
      idFormaPgto: params.idFormaPgto,
      status: 'pendente',
      dadosCliente: params.dadosCliente,
    } as any)

    for (const idProduto of params.itemProdutoIds) {
      await tx.orm.public.ItemVenda.create({
        idVenda: nextId,
        idProduto,
      } as any)
    }

    return nextId
  })
}

export async function updateVendaPagamentoExterno(idVenda: number, idPagamentoExterno: string) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    await tx.orm.public.Venda.where({ idVenda }).update({
      idPagamentoExterno,
    })
  })
}

export async function updateVendaStatus(idVenda: number, status: VendaStatus) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    await tx.orm.public.Venda.where({ idVenda }).update({
      status,
    })
  })
}

export async function updateVendaStatusAndPagamentoExterno(
  idVenda: number,
  status: VendaStatus,
  idPagamentoExterno: string
) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    await tx.orm.public.Venda.where({ idVenda }).update({
      status,
      idPagamentoExterno,
    })
  })
}
