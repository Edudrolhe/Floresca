import { z } from 'zod'

export const CheckoutSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  telefone: z.string().min(10, 'Telefone inválido'),
  email: z.string().min(1, 'Email é obrigatório').email('Email inválido'),
  cpf: z.string().min(11, 'CPF deve ter 11 dígitos').max(14, 'CPF inválido'),
  rua: z.string().min(3, 'Rua é obrigatória'),
  numero: z.string().min(1, 'Número é obrigatório'),
  complemento: z.string().optional(),
  bairro: z.string().min(3, 'Bairro é obrigatório'),
  cidade: z.string().min(3, 'Cidade é obrigatória'),
  cep: z.string().length(8, 'CEP deve ter 8 dígitos'),
  metodoPagamento: z.enum(['pix', 'credit_card']),
})

export type CheckoutInput = z.infer<typeof CheckoutSchema>
