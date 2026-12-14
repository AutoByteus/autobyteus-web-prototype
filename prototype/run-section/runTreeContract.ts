/**
 * run-section-baseline-refresh-775: the two runtime helpers of `@autobyteus/collaboration-stream-contracts`'s run tree DTOs
 * (2102e534b9 `run-tree-dtos.ts`) the run tree store uses. The design vendors an older build of the contracts without them.
 * `applyRunTreeChange` is the contract's rule, unchanged; the answer's check keeps only the shape the store reads (the
 * synthetic world builds the rows by the server's rules, `runSectionWorld.mjs`).
 */
import type { RunTreeDto } from '@autobyteus/collaboration-stream-contracts'

type TreeRow = Readonly<{ key: string; parentKey: string | null }>
export const applyRunTreeChange = <R extends TreeRow>(rows: readonly R[], change: Readonly<{ added: readonly R[]; removed: readonly string[]; updated: readonly R[] }>): R[] => {
  const removed = new Set(change.removed)
  const updated = new Map(change.updated.map((row) => [row.key, row]))
  const kept = rows.filter((row) => !removed.has(row.key)).map((row) => updated.get(row.key) ?? row)
  const keys = new Set(kept.map((row) => row.key))
  return displayOrder([...kept, ...change.added.filter((row) => !keys.has(row.key))])
}

const displayOrder = <R extends TreeRow>(rows: readonly R[]): R[] => {
  const keys = new Set(rows.map((row) => row.key))
  const children = new Map<string | null, R[]>()
  for (const row of rows) {
    const parent = row.parentKey !== null && keys.has(row.parentKey) ? row.parentKey : null
    children.set(parent, [...children.get(parent) ?? [], row])
  }
  const ordered: R[] = []
  const visit = (parentKey: string | null): void => {
    for (const row of children.get(parentKey) ?? []) { ordered.push(row); visit(row.key) }
  }
  visit(null)
  return ordered
}

export const runTreeDtoSchema = {
  parse(value: unknown): RunTreeDto {
    const tree = value as RunTreeDto | null
    if (!tree || typeof tree.runId !== 'string' || !Array.isArray(tree.rows)) throw new Error('The run tree answer is not a run tree.')
    return tree
  },
}
