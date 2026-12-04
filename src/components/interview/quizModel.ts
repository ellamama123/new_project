import { interviewQuestions } from '../../data/interviewQuestions'
import { quizOptions } from '../../data/quizOptions'

export const quizQuestions = interviewQuestions.map((question, index) => {
  const entry = quizOptions.find(item => item.question === question.question)
  if (!entry) throw new Error(`Thiếu lựa chọn: ${question.question}`)
  // ID của lựa chọn độc lập với vị trí A/B/C, giữ nguyên ý nghĩa khi hiển thị.
  const options = entry.options.map((text, id) => ({ id, text }))
  const offset = index % 3
  return { ...question, id: question.question, options: [...options.slice(offset), ...options.slice(0, offset)], correctId: 0 }
})
export type QuizProgress = { current: string; answers: Record<string, number> }
export const storageKey = 'nova-interview-quiz-v1'
export const emptyProgress = (): QuizProgress => ({ current: quizQuestions[0].id, answers: {} })

// Storage là đầu vào không tin cậy: bỏ câu không tồn tại và lựa chọn không hợp lệ.
export function parseProgress(raw: string | null): QuizProgress {
  const clean = emptyProgress()
  try {
    const saved: unknown = JSON.parse(raw ?? 'null')
    if (!saved || typeof saved !== 'object' || !('version' in saved) || saved.version !== 1) return clean
    if ('current' in saved && quizQuestions.some(q => q.id === saved.current)) clean.current = saved.current as string
    if ('answers' in saved && saved.answers && typeof saved.answers === 'object') {
      const answers = saved.answers as Record<string, unknown>
      for (const q of quizQuestions) {
        const answer = answers[q.id]
        if (typeof answer === 'number' && q.options.some(option => option.id === answer)) clean.answers[q.id] = answer
      }
    }
  } catch { /* JSON hỏng không được làm ứng dụng ngừng chạy. */ }
  return clean
}
export function answerQuestion(progress: QuizProgress, id: string, choice: number): QuizProgress {
  const question = quizQuestions.find(q => q.id === id)
  if (!question || Object.hasOwn(progress.answers, id) || !question.options.some(option => option.id === choice)) return progress
  return { ...progress, answers: { ...progress.answers, [id]: choice } }
}
export function getScore(progress: QuizProgress) {
  return quizQuestions.filter(q => progress.answers[q.id] === q.correctId).length
}
