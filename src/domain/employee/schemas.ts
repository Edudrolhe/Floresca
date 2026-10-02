import { z } from 'zod'

export const FuncionarioSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').max(50),
  cpf: z.string().min(1, 'CPF é obrigatório').max(50),
  telefone: z.string().min(1, 'Telefone é obrigatório').max(15),
  email: z.string().email('Email inválido').max(50),
  dataAdmissao: z.string().min(1, 'Data de admissão é obrigatória'),
  salario: z.number().min(0, 'Salário deve ser positivo'),
})

export type FuncionarioInput = z.infer<typeof FuncionarioSchema>
