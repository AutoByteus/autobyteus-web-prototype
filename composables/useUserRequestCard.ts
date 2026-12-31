import { computed, nextTick, reactive, useId, type ComputedRef, type Ref } from 'vue'
import type { RequestQuestion, UserRequest } from '~/prototype/user-requests/userRequestsFixture'
import { answerNotArrived, deliverAnswer, draftOf, exampleOfRun, isSettling, travel } from '~/prototype/user-requests/userRequestsWorld'
import { filledIn, requestName, startAnswer, withRecommendations } from '~/utils/userRequests/requestAnswers'
import { shortAddressOf } from '~/utils/userRequests/askedRequest'
import { openExternalLink } from '~/utils/externalLink'
import { useAddressReach } from '~/composables/useAddressReach'
import { useLocalization } from '~/composables/useLocalization'
import { useRightSideTabs } from '~/composables/useRightSideTabs'
import { useComputerFocus } from '~/composables/useComputerFocus'
import { useMobileNavigation } from '~/composables/mobile/useMobileNavigation'
import { useWorkspaceToolReveal } from '~/composables/layout/useWorkspaceToolReveal'
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime'
import { determineFilePreviewType } from '~/utils/fileExplorer/fileTypePolicy'
import type { ConversationFileLink } from '~/utils/eventMonitorFilePaths/absoluteFilePathAction'

/**
 * request-user-action-1016 (design): what the card of an open request does, whatever it looks like: picking, writing, what
 * is missing, Send, the files, the agent's computer. The `…Attrs` give a control its state, its keys and its words for a
 * screen reader; the card gives it its look.
 */
type Options = {
  request: ComputedRef<UserRequest | null>
  runId: () => string
  root: Ref<HTMLElement | null>
  openFile: (action: ConversationFileLink) => void
}

export const useUserRequestCard = ({ request, runId, root, openFile: emitFile }: Options) => {
  const { t } = useLocalization()
  const phone = isMobileRemoteAccessRuntime()
  const titleId = `user-request-${useId()}`
  const questionId = (index: number) => `${titleId}-q${index}`
  const fieldId = (index: number) => `${titleId}-f${index}`
  const markId = (index: number) => `${titleId}-r${index}`
  const missingId = (index: number) => `${titleId}-m${index}`

  const questions = computed<RequestQuestion[]>(() => (request.value?.action === 'answer_questions' ? request.value.questions : []))
  const files = computed<string[]>(() => (request.value?.action === 'review' ? request.value.reference_files ?? [] : []))
  /** One or two sentences of the agent for a review or an act; questions explain themselves. */
  const description = computed(() => (request.value && request.value.action !== 'answer_questions' ? request.value.description?.trim() ?? '' : ''))
  const review = computed(() => request.value?.action === 'review')
  /** The links he is asked to look at, and for one that does not open here the node it opens on. */
  const { onlyOn } = useAddressReach()
  const links = computed(() => (request.value?.action === 'review' ? request.value.links ?? [] : []).map((url) => ({ url, text: shortAddressOf(url), onlyOn: onlyOn(url, runId()) })))
  const computerId = computed(() => (request.value?.action === 'other' ? request.value.computer_id ?? null : null))
  const name = computed(() => (request.value ? requestName(request.value, t) : ''))
  const single = computed(() => questions.value.length === 1)
  const draft = computed(() => draftOf(request.value?.id ?? ''))
  /** It has just appeared: no press for a moment. */
  const settling = computed(() => isSettling(request.value?.id ?? ''))

  const isMissing = (index: number) => draft.value.missing.includes(index)
  /** What the question holds now: his own answer, or the recommended one he has not touched. */
  const answerOf = (index: number) => draft.value.answers[index] ?? startAnswer(questions.value[index])
  const isAnswered = (index: number) => {
    const answer = answerOf(index)
    return Array.isArray(answer) ? answer.length > 0 : Boolean(answer?.trim())
  }
  const isPicked = (index: number, choice: string) => {
    const answer = answerOf(index)
    return Array.isArray(answer) && answer.includes(choice)
  }
  const missing = computed(() => questions.value.flatMap((question, index) => (question.optional || isAnswered(index) ? [] : [index])))
  /** Whether pressing Send sends: every answer that is needed is there. With only optional ones it sends "No answer". */
  const ready = computed(() => {
    if (questions.value.length) return !missing.value.length
    return !draft.value.changing || Boolean(draft.value.review.trim())
  })

  // --- Picking and writing ---
  const answered = (index: number) => { draft.value.missing = draft.value.missing.filter((item) => item !== index); draft.value.failed = null }
  const pick = (index: number, choice: string, keep = false) => {
    const { choices = [], multiple } = questions.value[index]!
    const before = choices.filter((item) => isPicked(index, item))
    if (keep && before.includes(choice)) { draft.value.answers[index] = before; return }
    const next = before.includes(choice) ? before.filter((item) => item !== choice) : multiple ? [...before, choice] : [choice]
    // In the order the agent listed them, whatever the order he picked them in.
    draft.value.answers[index] = choices.filter((item) => next.includes(item))
    answered(index)
  }
  /** A click picks. A second one takes the answer away only where he may leave it out or pick several; the second of a double click does nothing. */
  let last = { choice: '', at: 0 }
  const clickChoice = (event: MouseEvent, index: number, choice: string) => {
    const now = { choice: `${index} ${choice}`, at: Date.now() }
    const double = event.detail > 0 && last.choice === now.choice && (event.detail > 1 || now.at - last.at < 500)
    last = event.detail ? now : { choice: '', at: 0 }
    if (!double) pick(index, choice, !(questions.value[index]!.multiple || questions.value[index]!.optional))
  }
  /** Enter picks, and on a picked choice it goes on as in a field; Space presses the choice. */
  const onChoiceKey = (event: KeyboardEvent, index: number, choice: string) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      if (event.repeat) return
      if (isPicked(index, choice)) goOn(index)
      else pick(index, choice)
    } else if (!questions.value[index]!.multiple) moveChoice(event, index)
  }
  const moveChoice = (event: KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    const choices = questions.value[index]?.choices ?? []
    if (!step) return
    event.preventDefault()
    const button = event.currentTarget as HTMLButtonElement
    const buttons = [...(button.closest('[role="radiogroup"]')?.querySelectorAll<HTMLButtonElement>('[role="radio"]') ?? [])]
    const next = (buttons.indexOf(button) + step + choices.length) % choices.length
    pick(index, choices[next]!, true)
    buttons[next]?.focus()
  }
  const grow = (field: HTMLTextAreaElement) => { field.style.height = 'auto'; if (field.scrollHeight) field.style.height = `${field.scrollHeight}px` }
  const vAutoGrow = { mounted: grow }

  /** To the next question, and from the last one Send. */
  const goOn = (index: number) => {
    const next = [...(root.value?.querySelectorAll<HTMLElement>('textarea, [role="radio"][tabindex="0"], [role="checkbox"]') ?? [])].find((stop) => Number(stop.dataset.question) > index)
    if (next) next.focus()
    else void submit()
  }
  /** Enter in a field goes on; Shift+Enter is a new line. On the phone it is a new line, as in the message box. */
  const onEnter = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing || phone) return
    event.preventDefault()
    if (!event.repeat) goOn(Number((event.target as HTMLElement).dataset.question))
  }

  const describedBy = (index: number) => (isMissing(index) ? missingId(index) : undefined)
  const groupAttrs = (index: number) => {
    const question = questions.value[index]!
    if (!question.choices) return { 'data-testid': 'user-request-question' }
    return {
      'role': question.multiple ? 'group' : 'radiogroup', 'aria-labelledby': questionId(index), 'aria-describedby': describedBy(index),
      'aria-invalid': isMissing(index) || undefined, 'aria-required': question.multiple || question.optional ? undefined : true, 'data-testid': 'user-request-question',
    }
  }
  const choiceAttrs = (index: number, choice: string) => {
    const { choices = [], multiple } = questions.value[index]!
    const stop = Math.max(0, choices.findIndex((item) => isPicked(index, item)))
    return {
      'type': 'button' as const, 'role': multiple ? 'checkbox' : 'radio', 'aria-checked': isPicked(index, choice), 'aria-describedby': describedBy(index),
      'tabindex': multiple || choices[stop] === choice ? 0 : -1, 'disabled': draft.value.sending, 'data-question': index, 'data-testid': 'user-request-choice',
      'onClick': (event: MouseEvent) => clickChoice(event, index, choice), 'onKeydown': (event: KeyboardEvent) => onChoiceKey(event, index, choice),
    }
  }
  const fieldAttrs = (index: number) => {
    const reviewing = !questions.value.length
    return {
      'id': fieldId(index), 'rows': 1, 'value': reviewing ? draft.value.review : String(answerOf(index)), 'disabled': draft.value.sending,
      'aria-invalid': isMissing(index) || undefined, 'aria-describedby': describedBy(index) ?? (isRecommended(index) ? markId(index) : undefined), 'aria-required': questions.value[index]?.optional ? undefined : true,
      'data-question': index, 'data-testid': 'user-request-field',
      'onInput': (event: Event) => {
        const field = event.target as HTMLTextAreaElement
        if (reviewing) draft.value.review = field.value
        else draft.value.answers[index] = field.value
        answered(index)
        grow(field)
      },
      'onKeydown': onEnter,
    }
  }

  // --- The recommended answer in a field ---
  const recommendedText = (index: number): string => { const answer = questions.value[index] ? startAnswer(questions.value[index]) : ''; return typeof answer === 'string' ? answer : '' }
  /** The field still holds it, word for word: then its mark stands after it. */
  const isRecommended = (index: number) => Boolean(recommendedText(index)) && answerOf(index) === recommendedText(index)
  /** The end of such a field: emptied, a way back to the recommended answer; with text and the cursor in it, a way to empty it. */
  const canRestore = (index: number) => Boolean(recommendedText(index)) && !isAnswered(index)
  const canClear = (index: number) => Boolean(recommendedText(index)) && isAnswered(index)
  const write = async (index: number, text: string | null) => {
    if (draft.value.sending) return
    if (text === null) delete draft.value.answers[index]
    else draft.value.answers[index] = text
    answered(index)
    await nextTick()
    const field = root.value?.querySelector<HTMLTextAreaElement>(`textarea[data-question="${index}"]`)
    if (!field) return
    grow(field)
    // To empty it is to write something else; to take the recommendation back is not, so the phone's keyboard stays as it is.
    if (text !== null || !phone) { field.focus({ preventScroll: true }); field.setSelectionRange(field.value.length, field.value.length) }
  }
  const clear = (index: number) => write(index, '')
  /** Not with the second press of a double one, which emptied the field. */
  const restore = (event: MouseEvent, index: number) => { if (event.detail < 2) void write(index, null) }

  // --- Files and the computer ---
  const fileName = (path: string) => path.split('/').filter(Boolean).at(-1) ?? path
  const fileAttrs = (path: string) => ({
    'type': 'button' as const, 'title': path, 'aria-label': t('userRequest.openFile', { name: fileName(path) }), 'data-testid': 'user-request-file',
    'onClick': () => emitFile({ kind: 'absolute', id: path, rawCandidate: path, normalizedCandidate: path, sourceKind: 'inline-code', displayLabel: fileName(path), previewType: determineFilePreviewType(path) } as ConversationFileLink),
  })
  /** A link opens outside the app, as a link in the chat. */
  const linkAttrs = (url: string, text: string) => ({
    'href': url, 'target': '_blank', 'rel': 'noopener noreferrer', 'title': url, 'aria-label': t('userRequest.openFile', { name: text }), 'data-testid': 'user-request-link',
    'onClick': (event: MouseEvent) => { event.preventDefault(); openExternalLink(url) },
  })
  const { setActiveTab } = useRightSideTabs()
  const revealTool = useWorkspaceToolReveal()
  const { openComputer } = useComputerFocus()
  const phoneNavigation = phone ? useMobileNavigation() : null
  const show = () => {
    if (!computerId.value) return
    if (phoneNavigation) void phoneNavigation.openComputer(computerId.value)
    else void openComputer(computerId.value, (tab) => (revealTool ? revealTool(tab) : setActiveTab(tab)))
  }

  // --- The two ways of a review ---
  const keepSendInView = async () => {
    await nextTick()
    root.value?.querySelector('[data-send-row]')?.scrollIntoView({ block: 'nearest' })
  }
  /** Opens the field, or goes back to the two ways; what he typed stays until he sends something. */
  const toggleChange = async () => {
    draft.value.changing = !draft.value.changing
    draft.value.missing = []
    draft.value.failed = null
    if (draft.value.changing) await focusQuestion(0)
    else { await nextTick(); root.value?.querySelector<HTMLElement>('[data-testid="user-request-change"]')?.focus({ preventScroll: true }) }
    await keepSendInView()
  }

  // --- Send ---
  const focusQuestion = async (index: number) => {
    await nextTick()
    const field = root.value?.querySelector<HTMLElement>(`textarea[data-question="${index}"], [data-question="${index}"][tabindex="0"]`)
    field?.focus({ preventScroll: true })
    field?.closest('[data-testid="user-request-question"]')?.scrollIntoView({ block: 'nearest' })
  }
  const submit = async () => {
    const asked = request.value
    const example = exampleOfRun(runId())
    if (!asked || !example || draft.value.sending) return
    const parts = filledIn(asked, withRecommendations(asked, draft.value), t)
    draft.value.missing = review.value && draft.value.changing && !parts.length ? [0] : missing.value
    if (draft.value.missing.length) { void focusQuestion(draft.value.missing[0]!); return }
    // Nothing filled in: every question was optional, the files are fine, or the thing is done.
    if (!parts.length) parts.push({ ask: name.value, answer: t({ answer_questions: 'userRequest.noAnswer', review: 'userRequest.looksGood', other: 'userRequest.done' }[asked.action]) })
    const mine = draft.value
    mine.sending = true
    mine.failed = null
    const outcome = await travel()
    mine.sending = false
    if (outcome !== 'arrived') { mine.failed = outcome; answerNotArrived(example, asked.id); void keepSendInView(); return }
    deliverAnswer(example, parts, '', !review.value || !mine.changing, asked.id)
  }

  return reactive({
    t, phone, titleId, questionId, fieldId, missingId, request, description, questions, files, links, linkAttrs, review, computerId, name, single, draft, settling, missing, ready,
    isMissing, isAnswered, isPicked, pick, groupAttrs, choiceAttrs, fieldAttrs, answerOf, markId, isRecommended, canClear, canRestore, clear, restore, fileAttrs, fileName, vAutoGrow, focusQuestion, show, toggleChange, submit,
  })
}
export type UserRequestCard = ReturnType<typeof useUserRequestCard>
