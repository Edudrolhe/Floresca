import type { Product } from '@/app/_components/product-grid'
import { getProductImage } from '@/app/_lib/utils'

export function toStoreProduct(p: {
  idProduto: number
  descricao: string
  preco: number
  precoOriginal: number | null
  parcelas?: number | null
}): Product {
  return {
    id: p.idProduto,
    name: p.descricao,
    price: p.preco,
    originalPrice: p.precoOriginal,
    parcelas: p.parcelas ?? 1,
    image: getProductImage(p.idProduto),
    badge: p.precoOriginal && p.precoOriginal > p.preco ? 'Promoção' : '',
  }
}
