import type { AnswerPart, RequestQuestion, UserRequest } from '~/prototype/user-requests/userRequestsFixture'
import type { RequestDraft } from '~/prototype/user-requests/userRequestsWorld'

type Translate = (key: string, values?: Record<string, unknown>) => string

/** The name on the card: AutoByteus's own words; the question itself when it is the only one; the agent's words for `other`. */
export const requestName = (request: UserRequest, t: Translate): string => {
  if (request.action === 'other') return request.action_name
  if (request.action === 'answer_questions' && request.questions.length === 1) return request.questions[0]!.text
  if (request.action === 'answer_questions') return t('userRequest.answer_questions.many', { count: request.questions.length })
  const counted = (kind: 'links' | 'files', count: number) => (count ? t(`userRequest.${kind}.${count === 1 ? 'one' : 'many'}`, { count }) : '')
  const [links, files] = [counted('links', request.links?.length ?? 0), counted('files', request.reference_files?.length ?? 0)]
  return t('userRequest.review', { what: links && files ? t('userRequest.linksAndFiles', { links, files }) : links || files })
}

/** One question's answer as he reads it in the message, or '' while it is empty. */
export const answerText = (draft: RequestDraft, index: number, t: Translate): string => {
  const answer = draft.answers[index]
  return Array.isArray(answer) ? answer.join(t('userRequest.listSeparator')) : (answer ?? '').trim()
}

/**
 * closed-request-card-1047: what a question holds when its form opens: the answer the agent recommends. The draft has only what
 * he picked or wrote himself, so a recommendation he did not touch is his answer with Send and in no other way.
 */
export const startAnswer = (question: RequestQuestion | undefined): string | string[] => {
  const recommended = question?.recommended?.trim() ?? ''
  if (!question?.choices) return recommended
  return question.choices.includes(recommended) ? [recommended] : []
}
export const withRecommendations = (request: UserRequest, draft: RequestDraft): RequestDraft => (
  request.action === 'answer_questions' ? { ...draft, answers: Object.fromEntries(request.questions.map((question, index) => [index, draft.answers[index] ?? startAnswer(question)])) } : draft
)

/**
 * What he filled in so far, as the lines of his message. As soon as one question is answered every question has its line,
 * so that the numbers hold; one he left out says "No answer" (`left`).
 */
export const filledIn = (request: UserRequest, draft: RequestDraft, t: Translate): AnswerPart[] => {
  if (request.action === 'answer_questions') {
    const parts = request.questions.map((question, index) => {
      const answer = answerText(draft, index, t)
      return answer ? { ask: question.text, answer } : { ask: question.text, answer: t('userRequest.noAnswer'), left: true }
    })
    return parts.some((part) => !part.left) ? parts : []
  }
  if (request.action === 'review') return draft.changing && draft.review.trim() ? [{ ask: requestName(request, t), answer: draft.review.trim() }] : []
  return []
}
