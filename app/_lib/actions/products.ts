'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { ProductSchema, type ProductInput } from '@/src/domain/product/schemas'
import * as productService from '@/src/backend/services/product.service'

export type { ProductInput }

export async function getProducts() {
  return productService.adminListProducts()
}

export async function getProduct(id: number) {
  return productService.adminGetProduct(id)
}

export async function createProduct(data: ProductInput) {
  const parsed = ProductSchema.parse(data)
  return productService.adminCreateProduct(parsed)
}

export async function updateProduct(id: number, data: ProductInput) {
  const parsed = ProductSchema.parse(data)
  await productService.adminUpdateProduct(id, parsed)
  redirect('/admin')
}

export async function deleteProduct(id: number) {
  await productService.adminDeleteProduct(id)
  revalidatePath('/admin')
}

export async function getCategorias() {
  return productService.adminListCategorias()
}

export async function uploadProductImage(productId: number, file: File) {
  const url = await productService.adminUploadProductImage(productId, file)
  revalidatePath('/admin')
  return url
}

export async function deleteProductImage(productId: number) {
  await productService.adminDeleteProductImage(productId)
  revalidatePath('/admin')
}
