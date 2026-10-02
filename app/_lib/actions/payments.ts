'use server'

import { CheckoutSchema, type CheckoutInput } from '@/src/domain/checkout/schemas'
import type { CartItem, CardData } from '@/src/domain/checkout/types'
import * as checkoutService from '@/src/backend/services/checkout.service'

export async function createPayment(
  data: CheckoutInput,
  cartItems: CartItem[]
) {
  const validated = CheckoutSchema.parse(data)
  return checkoutService.startPixCheckout(validated, cartItems)
}

export async function processCardPayment(
  data: CheckoutInput,
  cartItems: CartItem[],
  cardData: CardData,
  total: number
) {
  const validated = CheckoutSchema.parse({ ...data, email: data.email || '' })
  return checkoutService.processCardPayment(validated, cartItems, cardData, total)
}
