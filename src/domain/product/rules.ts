export const ALLOWED_IMAGE_TYPES = ['image/avif', 'image/jpeg', 'image/png', 'image/webp']
export const ALLOWED_IMAGE_EXTS = ['.avif', '.jpg', '.jpeg', '.png', '.webp']
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024

type ImageFile = { type: string; size: number; name: string }

export function assertValidProductImage(file: ImageFile) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Tipo de arquivo não permitido. Use: AVIF, JPG, PNG ou WEBP.')
  }

  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error('Arquivo muito grande. Tamanho máximo: 5MB.')
  }

  const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()
  if (!ALLOWED_IMAGE_EXTS.includes(ext)) {
    throw new Error('Extensão não permitida. Use: .avif, .jpg, .jpeg, .png ou .webp.')
  }

  return ext
}
