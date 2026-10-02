import { NextRequest, NextResponse } from 'next/server'
import { verifyWebhookSignature } from '@/src/backend/payments/mercadopago'
import { processPaymentNotification } from '@/src/backend/services/checkout.service'

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text()
    const body = JSON.parse(rawBody)

    const signature = request.headers.get('x-signature') || ''
    const webhookSecret = process.env.MERCADO_PAGO_WEBHOOK_SECRET

    if (webhookSecret && !verifyWebhookSignature(rawBody, signature, webhookSecret)) {
      console.warn('[Webhook] Invalid signature')
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }

    if (body.type !== 'payment') {
      return NextResponse.json({ received: true })
    }

    const paymentId = body.data?.id
    if (!paymentId) {
      return NextResponse.json({ error: 'No payment ID' }, { status: 400 })
    }

    const handled = await processPaymentNotification(String(paymentId))
    if (!handled) {
      return NextResponse.json({ error: 'No external reference' }, { status: 400 })
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
