import type { CheckoutInput } from './schemas'
import type { CartItem } from './types'

export const FRETE_GRATIS_APARTIR_DE = 100
export const FRETE_PADRAO = 15

export function calculateTotal(cartItems: CartItem[]) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const frete = subtotal >= FRETE_GRATIS_APARTIR_DE ? 0 : FRETE_PADRAO
  return subtotal + frete
}

export function formatEndereco(validated: CheckoutInput) {
  const complemento = validated.complemento ? ` - ${validated.complemento}` : ''
  return `${validated.rua}, ${validated.numero}${complemento}, ${validated.bairro}, ${validated.cidade} - ${validated.cep}`
}

export function buildDadosCliente(validated: CheckoutInput) {
  return JSON.stringify({
    nome: validated.nome,
    telefone: validated.telefone,
    email: validated.email || null,
    cpf: validated.cpf || null,
    endereco: formatEndereco(validated),
  })
}
