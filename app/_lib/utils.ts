export { cn } from 'cn'

export function toPlainDate(dateStr: string) {
  return (globalThis as any).Temporal.PlainDate.from(dateStr)
}

export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('pt-BR')
}

export function formatCurrency(value: number | null | undefined): string {
  if (value == null) return '-'
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

const imageOverrides: Record<number, string> = {
  2: '/produtos/09.avif',
}

export function getProductImage(idProduto: number): string {
  if (imageOverrides[idProduto]) return imageOverrides[idProduto]
  return `/produtos/${String(idProduto).padStart(2, '0')}.avif`
}
