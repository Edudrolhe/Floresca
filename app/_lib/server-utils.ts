import { auth } from '@/src/prisma/auth'
import { db } from '@/src/prisma/db'

export async function requireAdmin() {
  const session = await auth()
  const role = session?.user?.role
  if (role !== 'admin' && role !== 'employee') {
    throw new Error('Acesso não autorizado')
  }
  return session!
}

type IdTable = 'Venda' | 'Produto' | 'Funcionario'

const NEXT_ID_SQL: Record<IdTable, string> = {
  Venda: 'SELECT COALESCE(MAX("idVenda"),0)+1 AS next_id FROM "Venda"',
  Produto: 'SELECT COALESCE(MAX("idProduto"),0)+1 AS next_id FROM "Produto"',
  Funcionario:
    'SELECT COALESCE(MAX("idFunconario"),0)+1 AS next_id FROM "Funcionario"',
}

const ID_LOCK_KEY: Record<IdTable, number> = {
  Venda: 9001,
  Produto: 9002,
  Funcionario: 9003,
}

export async function getNextId(tx: any, table: IdTable): Promise<number> {
  await tx.query(
    (db.raw.sql as any)([
      `SELECT pg_advisory_xact_lock(${ID_LOCK_KEY[table]})`,
    ])
      .returnsRow({})
      .build()
  )
  const rows = await tx.query(
    (db.raw.sql as any)([NEXT_ID_SQL[table]])
      .returnsRow({ next_id: 'pg/int4@1' })
      .build()
  )
  return rows[0].next_id
}
