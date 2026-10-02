import { MercadoPagoConfig, Preference, Payment } from 'mercadopago'
import crypto from 'crypto'

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN!,
})

type PreferenceBody = Parameters<Preference['create']>[0]['body']
type PaymentBody = Parameters<Payment['create']>[0]['body']

export async function createCartPreference(preferenceData: PreferenceBody) {
  const preference = new Preference(client)
  return preference.create({ body: preferenceData })
}

export async function createCardPayment(paymentBody: PaymentBody) {
  const payment = new Payment(client)
  return payment.create({ body: paymentBody })
}

export async function getPaymentById(paymentId: string) {
  const payment = new Payment(client)
  return payment.get({ id: paymentId })
}

export function verifyWebhookSignature(rawBody: string, signature: string, secret: string): boolean {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex')
  return signature === expectedSignature
}
