import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useVault } from '~/stores/keyVaultStore'
import { vaultOption } from '~/types/keyVault'
import type { OrganizationSpending } from '~/types/usageFigures'

interface Row { keyring: string; name: string; spending: OrganizationSpending }
/** Gemini's organizations are of one provider, although the vault keeps them in two places; with some in both, the line says in which. */
const GEMINI = /^Gemini \((.+)\)$/

/** The lines of the tabs Budgets and Spending, the same in both, and the one a link leads to. */
export const useOrganizationRows = () => {
  const { keyringName, spending } = useVault()
  /** Every organization, also one without a key now: the providers by name, a provider's organizations as the API keys tab has them. So each has the same place in every month. */
  const groups = computed(() => {
    const found = new Map<string, Row[]>()
    for (const entry of spending.value?.organizations ?? []) {
      const keyring = vaultOption(entry.keyring)
      if (!keyring) continue
      const name = keyringName(keyring)
      const provider = GEMINI.test(name) ? 'Gemini' : name
      found.set(provider, [...(found.get(provider) ?? []), { keyring, name: entry.label, spending: entry }])
    }
    return [...found].map(([name, rows]) => ({
      name,
      rows: (new Set(rows.map((row) => row.keyring)).size > 1 ? rows.map((row) => ({ ...row, name: `${row.name} (${GEMINI.exec(keyringName(row.keyring))?.[1]})` })) : rows),
    })).sort((left, right) => left.name.localeCompare(right.name))
  })
  /** A link from a stopped run, a notice or the other tab names its organization: that line opens. */
  const route = useRoute()
  const linked = computed(() => groups.value.flatMap((group) => group.rows).find((row) => row.keyring === route.query.provider && row.spending.label === route.query.organization)?.spending.id)
  /** Once: then the address no longer names it, so coming back to this tab does not open it again. The provider stays for the tab API keys. */
  const router = useRouter()
  watch(linked, (id) => { if (id) void router.replace({ path: route.path, query: { ...route.query, organization: undefined } }) }, { flush: 'post', immediate: true })
  return { groups, linked }
}
