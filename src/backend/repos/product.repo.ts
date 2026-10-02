import { db, connectDatabase } from '@/src/backend/db/client'
import { getNextId } from '@/src/backend/db/id-generator'
import type { ProductInput } from '@/src/domain/product/schemas'

export async function listProducts() {
  await connectDatabase()
  return db.orm.public.Produto.all()
}

export async function getProductById(id: number) {
  await connectDatabase()
  return db.orm.public.Produto.where({ idProduto: id }).first()
}

export async function listCategorias() {
  await connectDatabase()
  return db.orm.public.TipoProduto.all()
}

export async function createProduct(data: ProductInput): Promise<number> {
  await connectDatabase()

  return db.transaction(async (tx) => {
    const nextId = await getNextId(tx, 'Produto')

    await tx.orm.public.Produto.create({
      idProduto: nextId,
      codBarras: data.codBarras,
      descricao: data.descricao,
      categoria: data.categoria,
      quantidade: data.quantidade,
      preco: data.preco,
      precoOriginal: data.precoOriginal ?? null,
      parcelas: data.parcelas ?? 1,
      idCategoria: data.idCategoria ?? null,
    } as any)

    return nextId
  })
}

export async function updateProduct(id: number, data: ProductInput) {
  await connectDatabase()

  await db.orm.public.Produto.where({ idProduto: id }).update({
    codBarras: data.codBarras,
    descricao: data.descricao,
    categoria: data.categoria,
    quantidade: data.quantidade,
    preco: data.preco,
    precoOriginal: data.precoOriginal ?? null,
    parcelas: data.parcelas ?? 1,
    idCategoria: data.idCategoria ?? null,
  } as any)
}

export async function deleteProductWithItems(id: number) {
  await connectDatabase()

  await db.transaction(async (tx) => {
    await tx.orm.public.ItemVenda.where({ idProduto: id }).delete()
    await tx.orm.public.Produto.where({ idProduto: id }).delete()
  })
}
