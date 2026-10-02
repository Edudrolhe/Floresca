import { db } from './client'
import type { Tx } from './tx'

export type IdTable = 'Venda' | 'Produto' | 'Funcionario'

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

export async function getNextId(tx: Tx, table: IdTable): Promise<number> {
  await tx.query(
    (db.raw.sql as any)([
      `SELECT pg_advisory_xact_lock(${ID_LOCK_KEY[table]})`,
    ])
      .returnsRow({})
      .build()
  )
  const rows = (await tx.query(
    (db.raw.sql as any)([NEXT_ID_SQL[table]])
      .returnsRow({ next_id: 'pg/int4@1' })
      .build()
  )) as { next_id: number }[]
  return rows[0].next_id
}
