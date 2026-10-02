'use client'

import { Button } from '@/app/_components/ui/button'
import { AlertTriangleIcon } from 'lucide-react'

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <div className="rounded-full bg-red-50 p-4">
        <AlertTriangleIcon className="size-8 text-red-600" />
      </div>
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-gray-900">
          Algo deu errado
        </h2>
        <p className="text-sm text-gray-500">
          Ocorreu um erro ao carregar esta página. Tente novamente.
        </p>
      </div>
      <Button onClick={reset} className="bg-purple-700 hover:bg-purple-800">
        Tentar novamente
      </Button>
    </div>
  )
}
