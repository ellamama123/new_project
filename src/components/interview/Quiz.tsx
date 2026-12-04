import { useEffect, useRef, useState } from 'react'
import { Alert, Button, Popconfirm, Progress, Select } from 'antd'
import { answerQuestion, emptyProgress, getScore, parseProgress, quizQuestions, storageKey, type QuizProgress } from './quizModel'

const categories = [...new Set(quizQuestions.map(question => question.category))]
export default function Quiz() {
  const [progress, setProgress] = useState<QuizProgress>(() => {
    try { return parseProgress(localStorage.getItem(storageKey)) } catch { return emptyProgress() }
  })
  const [category, setCategory] = useState('all')
  const [saveFailed, setSaveFailed] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const questions = quizQuestions.filter(q => category === 'all' || q.category === category)
  const question = questions.find(q => q.id === progress.current) ?? questions[0]
  const index = questions.indexOf(question)
  const selected = progress.answers[question.id]
  const answered = selected !== undefined
  const completed = Object.keys(progress.answers).length
  const score = getScore(progress)
  const correctLetter = 'ABC'[question.options.findIndex(option => option.id === question.correctId)]

  // Chỉ ghi khi có thao tác. Nếu storage bị chặn/hết chỗ, vẫn học trong bộ nhớ.
  function commit(next: QuizProgress) {
    setProgress(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify({ version: 1, ...next }))
      setSaveFailed(false)
    } catch { setSaveFailed(true) }
  }
  useEffect(() => { heading.current?.focus() }, [question.id])
  function go(id: string) { commit({ ...progress, current: id }) }
  return <section className="quiz" aria-label="Trắc nghiệm phỏng vấn">
    <p>Bấm A, B hoặc C để chấm ngay. Lần chọn đầu được tính điểm. Tiến độ lưu trên trình duyệt này; đổi tab hoặc tải lại vẫn học tiếp được.</p>
    {saveFailed && <Alert type="warning" showIcon title="Không lưu được trên trình duyệt. Tiến độ hiện tại chỉ giữ trong phiên đang mở." />}
    <div className="lab-actions">
      <Select aria-label="Chủ đề trắc nghiệm" value={category} onChange={value => {
        setCategory(value)
        const first = quizQuestions.find(q => (value === 'all' || q.category === value) && progress.answers[q.id] === undefined)
          ?? quizQuestions.find(q => value === 'all' || q.category === value)!
        go(first.id)
      }} options={[{ value: 'all', label: 'Tất cả chủ đề' }, ...categories.map(value => ({ value, label: value }))]} style={{ minWidth: 230 }} />
      <Popconfirm title="Xóa toàn bộ điểm và tiến độ để làm lại?" onConfirm={() => { setCategory('all'); commit(emptyProgress()) }} okText="Làm lại" cancelText="Giữ tiến độ"><Button>Làm lại từ đầu</Button></Popconfirm>
    </div>
    <p>Đã trả lời <strong>{completed}/{quizQuestions.length}</strong> · Đúng <strong>{score}</strong> · Sai <strong>{completed - score}</strong></p>
    <Progress percent={Math.round(completed / quizQuestions.length * 100)} aria-label="Tiến độ toàn bộ bài" />
    {completed === quizQuestions.length && <Alert type="success" title={`Hoàn thành! Bạn đúng ${score}/${quizQuestions.length} câu. Dùng các nút điều hướng để xem lại lời giải.`} />}
    <article className="lab-card">
      <p>{question.category} · Câu {index + 1}/{questions.length}{category !== 'all' ? ' trong chủ đề' : ''}</p>
      <h3 ref={heading} tabIndex={-1}>{question.question}</h3>
      <p>Chọn nhận định đúng nhất:</p>
      <div className="quiz-options">{question.options.map((option, position) => <button key={option.id} type="button" disabled={answered}
        className={`quiz-option ${answered && option.id === question.correctId ? 'quiz-correct' : ''} ${answered && selected === option.id && selected !== question.correctId ? 'quiz-wrong' : ''}`}
        onClick={() => commit(answerQuestion(progress, question.id, option.id))}>
        <strong>{'ABC'[position]}.</strong> {option.text}
        {answered && option.id === question.correctId && <span> — Đáp án đúng</span>}
        {selected === option.id && <span> — Bạn đã chọn</span>}
      </button>)}</div>
      {answered && <div role="status" className="quiz-feedback">
        <h4>{selected === question.correctId ? 'Chính xác!' : `Chưa đúng. Đáp án đúng là ${correctLetter}.`}</h4>
        <p>{question.answer}</p>
        <h4>Ví dụ và cách kiểm chứng</h4><pre><code>{question.example}</code></pre>
        <p><strong>Thử suy nghĩ thêm:</strong> {question.followUp}</p>
        {question.source && <a href={question.source} target="_blank" rel="noreferrer">Đọc tài liệu chính thức</a>}
      </div>}
      <div className="lab-actions">
        <Button disabled={index === 0} onClick={() => go(questions[index - 1].id)}>Câu trước</Button>
        <Button type="primary" disabled={index === questions.length - 1} onClick={() => go(questions[index + 1].id)}>{answered ? 'Câu tiếp theo' : 'Bỏ qua câu này'}</Button>
        <Button disabled={!questions.some(q => progress.answers[q.id] === undefined)} onClick={() => {
          const next = questions.find(q => progress.answers[q.id] === undefined)
          if (next) go(next.id)
        }}>Tới câu chưa trả lời</Button>
      </div>
    </article>
  </section>
}
