import { z } from 'zod'

export const ProductSchema = z.object({
  descricao: z.string().min(1, 'Descrição é obrigatória').max(50),
  preco: z.number().min(0, 'Preço deve ser positivo'),
  precoOriginal: z.number().min(0).nullable().optional(),
  parcelas: z.number().int().min(1).optional(),
  categoria: z.string().min(1, 'Categoria é obrigatória').max(50),
  quantidade: z.number().int().min(0, 'Quantidade não pode ser negativa'),
  codBarras: z.number(),
  idCategoria: z.number().int().nullable().optional(),
})

export type ProductInput = z.infer<typeof ProductSchema>
