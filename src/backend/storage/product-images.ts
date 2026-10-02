import { writeFile, unlink } from 'fs/promises'
import path from 'path'
import { assertValidProductImage } from '@/src/domain/product/rules'

const IMAGE_EXTENSIONS = ['.avif', '.jpg', '.jpeg', '.png', '.webp']

export async function saveProductImage(productId: number, file: File): Promise<string> {
  const ext = assertValidProductImage(file)

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const filename = `${String(productId).padStart(2, '0')}${ext}`
  const filepath = path.join(process.cwd(), 'public/produtos', filename)

  await writeFile(filepath, buffer)
  return `/produtos/${filename}`
}

export async function deleteProductImages(productId: number): Promise<void> {
  for (const ext of IMAGE_EXTENSIONS) {
    const filepath = path.join(
      process.cwd(),
      'public/produtos',
      `${String(productId).padStart(2, '0')}${ext}`
    )
    try {
      await unlink(filepath)
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code
      if (code !== 'ENOENT' && code !== 'EROFS') throw error
    }
  }
}
