export type CartItem = {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export type CardData = {
  token: string
  paymentMethodId: string
  issuerId: string
  installments: number
}
