import * as saleRepo from '@/src/backend/repos/sale.repo'
import {
  createCartPreference,
  createCardPayment,
  getPaymentById,
} from '@/src/backend/payments/mercadopago'
import { sendOrderConfirmation } from '@/src/backend/email/order-confirmation'
import { calculateTotal, buildDadosCliente, formatEndereco } from '@/src/domain/checkout/rules'
import { mapMercadoPagoStatus } from '@/src/domain/sales/rules'
import type { CheckoutInput } from '@/src/domain/checkout/schemas'
import type { CartItem, CardData } from '@/src/domain/checkout/types'

function buildPayerEmail(validated: CheckoutInput) {
  return (
    validated.email ||
    `${validated.nome.toLowerCase().replace(/\s/g, '.')}@floresca.com`
  )
}

async function createCheckoutVendaRecord(
  validated: CheckoutInput,
  cartItems: CartItem[],
  total: number,
  idFormaPgto: number
) {
  const produtoStr = cartItems.map((i) => i.name).join(', ')
  const quantidadeTotal = cartItems.reduce((sum, i) => sum + i.quantity, 0)

  return saleRepo.createCheckoutVenda({
    produto: produtoStr,
    quantidade: quantidadeTotal,
    preco: cartItems[0]?.price || 0,
    totalVenda: total,
    idFormaPgto,
    dadosCliente: buildDadosCliente(validated),
    itemProdutoIds: cartItems.map((item) => item.id),
  })
}

export async function startPixCheckout(validated: CheckoutInput, cartItems: CartItem[]) {
  const total = calculateTotal(cartItems)
  const venda = await createCheckoutVendaRecord(validated, cartItems, total, 5)

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

  const preferenceData = {
    items: cartItems.map((item) => ({
      id: String(item.id),
      title: item.name,
      quantity: item.quantity,
      unit_price: item.price,
      currency_id: 'BRL',
    })),
    payer: {
      name: validated.nome.split(' ')[0],
      surname: validated.nome.split(' ').slice(1).join(' ') || validated.nome.split(' ')[0],
      email: buildPayerEmail(validated),
      phone: { number: validated.telefone },
      address: { zip_code: validated.cep, street_name: validated.rua, street_number: validated.numero },
    },
    payment_methods: { installments: 12 },
    back_urls: {
      success: `${baseUrl}/obrigado`,
      failure: `${baseUrl}/checkout`,
      pending: `${baseUrl}/obrigado`,
    },
    notification_url: `${baseUrl}/api/webhooks/mercadopago`,
    statement_descriptor: 'FLORESCA',
    external_reference: String(venda),
  }

  const response = await createCartPreference(preferenceData)

  await saleRepo.updateVendaPagamentoExterno(venda, String(response.id))

  sendOrderConfirmation({
    email: validated.email || '',
    nome: validated.nome,
    vendaId: venda,
    itens: cartItems,
    total,
    metodoPagamento: 'pix',
    endereco: formatEndereco(validated),
    status: 'pendente',
  }).catch((err) => console.error('[Email] Failed to send Pix order email:', err))

  return {
    redirectUrl: response.sandbox_init_point || response.init_point,
    preferenceId: response.id,
    vendaId: venda,
  }
}

export async function processCardPayment(
  validated: CheckoutInput,
  cartItems: CartItem[],
  cardData: CardData,
  total: number
) {
  try {
    const venda = await createCheckoutVendaRecord(validated, cartItems, total, 1)

    console.log('[processCardPayment] Processing payment for order', venda)

    const paymentResponse = await createCardPayment({
      transaction_amount: total,
      token: cardData.token,
      description: `Pedido Floresca #${venda}`,
      installments: cardData.installments,
      payment_method_id: cardData.paymentMethodId,
      issuer_id: Number(cardData.issuerId),
      payer: {
        email: buildPayerEmail(validated),
        identification: {
          type: 'CPF',
          number: validated.cpf.replace(/\D/g, ''),
        },
      },
      external_reference: String(venda),
    })

    console.log('[processCardPayment] MP response:', {
      id: paymentResponse.id,
      status: paymentResponse.status,
      status_detail: paymentResponse.status_detail,
    })

    const paymentStatus = paymentResponse.status
    const mercadoPagoId = String(paymentResponse.id)

    await saleRepo.updateVendaStatusAndPagamentoExterno(
      venda,
      mapMercadoPagoStatus(paymentStatus),
      mercadoPagoId
    )

    if (paymentStatus === 'approved') {
      sendOrderConfirmation({
        email: validated.email || '',
        nome: validated.nome,
        vendaId: venda,
        itens: cartItems,
        total,
        metodoPagamento: 'credit_card',
        endereco: formatEndereco(validated),
        status: 'aprovado',
      }).catch((err) => console.error('[Email] Failed to send card order email:', err))

      return { success: true, vendaId: venda }
    } else if (paymentStatus === 'rejected') {
      const statusDetail = paymentResponse.status_detail
      console.error('[processCardPayment] Payment rejected:', {
        status: paymentStatus,
        status_detail: statusDetail,
      })
      return { success: false, error: `Pagamento recusado (${statusDetail || paymentStatus}). Verifique os dados do cartão.` }
    } else {
      return { success: true, vendaId: venda }
    }
  } catch (err) {
    console.error('[processCardPayment] Error:', err)
    const message = err instanceof Error ? err.message : 'Erro ao processar pagamento'
    return { success: false, error: message || 'Erro ao processar pagamento' }
  }
}

export async function processPaymentNotification(paymentId: string): Promise<boolean> {
  const paymentData = await getPaymentById(paymentId)

  const vendaId = paymentData.external_reference
  if (!vendaId) return false

  await saleRepo.updateVendaStatus(Number(vendaId), mapMercadoPagoStatus(paymentData.status))
  return true
}
