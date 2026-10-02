import Link from 'next/link'
import { Button } from '@/app/_components/ui/button'
import { Card, CardContent } from '@/app/_components/ui/card'
import {
  PlusIcon,
  ShoppingCartIcon,
  DollarSignIcon,
  ClockIcon,
  XCircleIcon,
} from 'lucide-react'
import { VendaTable } from '@/app/_components/admin/venda-table'
import { formatCurrency } from '@/app/_lib/utils'
import { getVendas, getFuncionarios, getClientes, getFormasPagto } from '@/app/_lib/actions/vendas'

export default async function VendasPage() {
  const [vendasRaw, funcionarios, clientes, formasPagto] = await Promise.all([
    getVendas(),
    getFuncionarios(),
    getClientes(),
    getFormasPagto(),
  ])

  const vendas = vendasRaw.map((v: any) => ({
    ...v,
    funcionarioNome: v.idFuncionario
      ? funcionarios.find((f: any) => f.idFuncionario === v.idFuncionario)?.nome || null
      : null,
    clienteNome: v.idCliente
      ? clientes.find((c: any) => c.idCliente === v.idCliente)?.nome || null
      : null,
    formaPagtoNome: formasPagto.find((f: any) => f.idFormaPgto === v.idFormaPgto)?.descricao || null,
  }))

  const faturamento = vendas.reduce(
    (sum: number, v: any) => sum + Number(v.totalVenda || 0),
    0
  )
  const pendentes = vendas.filter((v: any) => v.status === 'pendente').length
  const canceladas = vendas.filter((v: any) => v.status === 'cancelado').length

  const stats = [
    {
      label: 'Total de Vendas',
      value: vendas.length,
      icon: ShoppingCartIcon,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      label: 'Faturamento',
      value: formatCurrency(faturamento),
      icon: DollarSignIcon,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      label: 'Pendentes',
      value: pendentes,
      icon: ClockIcon,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      label: 'Canceladas',
      value: canceladas,
      icon: XCircleIcon,
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vendas</h1>
          <p className="text-sm text-gray-500">Gerencie as vendas da floricultura</p>
        </div>
        <Link href="/admin/vendas/novo">
          <Button className="bg-purple-700 hover:bg-purple-800">
            <PlusIcon className="mr-2 size-4" />
            Nova Venda
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-4">
              <div className={`rounded-lg p-3 ${stat.bg}`}>
                <stat.icon className={`size-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <VendaTable vendas={vendas} />
    </div>
  )
}
