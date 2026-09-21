import { NextResponse } from 'next/server'
import { db, connectDatabase } from '@/src/prisma/db'
import { getProductImage } from '@/app/_lib/utils'

export async function GET() {
  await connectDatabase()
  const produtos = await db.orm.public.Produto.all()

  const products = produtos.map((p) => ({
    id: p.idProduto,
    name: p.descricao,
    price: p.preco,
    originalPrice: p.precoOriginal,
    parcelas: p.parcelas ?? 1,
    image: getProductImage(p.idProduto),
    badge: p.precoOriginal && p.precoOriginal > p.preco ? 'Promoção' : '',
  }))

  return NextResponse.json(products)
}
