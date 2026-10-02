import { requireAdmin } from '@/src/backend/auth/require-admin'
import { saveProductImage, deleteProductImages } from '@/src/backend/storage/product-images'
import * as productRepo from '@/src/backend/repos/product.repo'
import type { ProductInput } from '@/src/domain/product/schemas'

export async function adminListProducts() {
  await requireAdmin()
  return productRepo.listProducts()
}

export async function adminGetProduct(id: number) {
  await requireAdmin()
  return productRepo.getProductById(id)
}

export async function adminListCategorias() {
  await requireAdmin()
  return productRepo.listCategorias()
}

export async function adminCreateProduct(data: ProductInput) {
  await requireAdmin()
  return productRepo.createProduct(data)
}

export async function adminUpdateProduct(id: number, data: ProductInput) {
  await requireAdmin()
  return productRepo.updateProduct(id, data)
}

export async function adminDeleteProduct(id: number) {
  await requireAdmin()
  await productRepo.deleteProductWithItems(id)
  await deleteProductImages(id)
}

export async function adminUploadProductImage(productId: number, file: File) {
  await requireAdmin()
  return saveProductImage(productId, file)
}

export async function adminDeleteProductImage(productId: number) {
  await requireAdmin()
  await deleteProductImages(productId)
}
