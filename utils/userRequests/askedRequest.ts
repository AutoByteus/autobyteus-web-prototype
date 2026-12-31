/**
 * closed-request-card-1047 (design): what an agent asked with `request_user_action`, read from the call's arguments. The
 * chat's card shows it as one short line, as it shows a command; the call's details show it in full.
 */
export const REQUEST_TOOL = 'request_user_action'

export type AskedQuestion = { text: string; choices: string[]; recommended: string }
export type AskedRequest =
  | { kind: 'questions'; questions: AskedQuestion[] }
  | { kind: 'review'; description: string; links: string[]; paths: string[] }
  | { kind: 'act'; name: string; description: string }

const texts = (value: unknown): string[] => (Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string' && Boolean(item.trim())) : [])

export const isWebAddress = (url: string): boolean => /^https?:\/\/[^\s/]/i.test(url.trim())
/** As a browser shows an address: without `http://`, and without the `/` of a bare host. */
export const shortAddressOf = (url: string): string => url.trim().replace(/^https?:\/\//i, '').replace(/^([^/?#]+)\/$/, '$1')
/** An address that means "this computer" wherever it is opened. */
export const isLocalAddress = (url: string): boolean => {
  try {
    const host = new URL(url.trim()).hostname.toLowerCase()
    return host === 'localhost' || host.endsWith('.localhost') || host === '0.0.0.0' || host === '[::1]' || /^127\./.test(host)
  } catch { return false }
}

/** Null when the arguments are not a request the user could have seen (a refused call). */
export const askedRequestOf = (args: Record<string, any> | null | undefined): AskedRequest | null => {
  if (args?.action === 'answer_questions' && Array.isArray(args.questions)) {
    const questions = args.questions.filter((item: any) => item?.text?.trim?.()).map((item: any) => ({ text: item.text.trim(), choices: texts(item.choices), recommended: typeof item.recommended === 'string' ? item.recommended.trim() : '' }))
    return questions.length ? { kind: 'questions', questions } : null
  }
  const description = typeof args?.description === 'string' ? args.description.trim() : ''
  if (args?.action === 'review') {
    const [links, paths] = [texts(args.links).filter(isWebAddress), texts(args.reference_files)]
    return links.length || paths.length ? { kind: 'review', description, links, paths } : null
  }
  return args?.action === 'other' && args.action_name?.trim?.() ? { kind: 'act', name: args.action_name.trim(), description } : null
}

export const askedRequestOfCall = (call: { toolName: string; arguments?: Record<string, any> | null }): AskedRequest | null => (
  call.toolName.trim().toLowerCase() === REQUEST_TOOL ? askedRequestOf(call.arguments) : null
)

const oneLine = (text: string): string => text.replace(/\s+/g, ' ')

export const fileNameOf = (path: string): string => path.split(/[\\/]/).filter(Boolean).at(-1) ?? path

/** With its folder, as the cards of the file tools name a file. */
export const shortPathOf = (path: string): string => path.split(/[\\/]/).filter(Boolean).slice(-2).join('/') || path

/** One line for a card: the question, or all of them with their numbers; the addresses and the files' names; the act. Its place cuts it. */
export const askedLine = (asked: AskedRequest): string => {
  if (asked.kind === 'act') return oneLine(asked.name)
  if (asked.kind === 'review') return [...asked.links.map(shortAddressOf), ...asked.paths.map(fileNameOf)].join(', ')
  if (asked.questions.length === 1) return oneLine(asked.questions[0]!.text)
  return asked.questions.map((question, index) => `${index + 1}. ${oneLine(question.text)}`).join(' ')
}
