import type { VendaStatus } from './schemas'

const MP_STATUS_TO_VENDA: Record<string, VendaStatus> = {
  approved: 'aprovado',
  authorized: 'aprovado',
  pending: 'pendente',
  in_process: 'pendente',
  in_mediation: 'pendente',
  cancelled: 'cancelado',
  expired: 'cancelado',
  rejected: 'cancelado',
  refunded: 'reembolsado',
  charged_back: 'reembolsado',
}

export function mapMercadoPagoStatus(mpStatus: string | null | undefined): VendaStatus {
  return (mpStatus && MP_STATUS_TO_VENDA[mpStatus]) || 'pendente'
}
