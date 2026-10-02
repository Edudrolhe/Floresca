import { z } from 'zod'

export const VendaSchema = z.object({
  dataVenda: z.string().min(1, 'Data é obrigatória'),
  produto: z.string().min(1, 'Produto é obrigatório'),
  quantidade: z.number().int().min(1, 'Quantidade deve ser pelo menos 1'),
  preco: z.number().min(0, 'Preço deve ser positivo'),
  totalVenda: z.number().min(0, 'Total deve ser positivo'),
  idFormaPgto: z.number().int().min(1, 'Forma de pagamento é obrigatória'),
  idFuncionario: z.number().int().nullable().optional(),
  idCliente: z.number().int().nullable().optional(),
  itens: z.array(z.object({ idProduto: z.number().int() })).min(1, 'Adicione pelo menos um produto'),
}).refine((data) => data.idFuncionario || data.idCliente, {
  message: 'Selecione um funcionário ou cliente',
})

export type VendaInput = z.infer<typeof VendaSchema>

export type VendaStatus = 'pendente' | 'aprovado' | 'cancelado' | 'reembolsado'
