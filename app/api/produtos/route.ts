import { NextResponse } from 'next/server'
import { getStoreProducts } from '@/src/backend/services/catalog.service'
import { toStoreProduct } from '@/app/_lib/store-product'

export async function GET() {
  const produtos = await getStoreProducts()

  return NextResponse.json(produtos.map(toStoreProduct))
}
