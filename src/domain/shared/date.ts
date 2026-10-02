type TemporalApi = { PlainDate: { from: (dateStr: string) => unknown } }

export function toPlainDate(dateStr: string) {
  const temporal = (globalThis as unknown as { Temporal: TemporalApi }).Temporal
  return temporal.PlainDate.from(dateStr)
}
