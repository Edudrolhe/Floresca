import * as productRepo from '@/src/backend/repos/product.repo'

export async function getStoreProducts() {
  return productRepo.listProducts()
}

export async function getStoreProduct(id: number) {
  return productRepo.getProductById(id)
}
