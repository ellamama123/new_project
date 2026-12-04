import { useState } from 'react'
import { Button, Input, Progress, Tag } from 'antd'
import { interviewLessons } from '../../data/interviewLessons'

export default function StudyGuide() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(interviewLessons[0].id)
  const [completed, setCompleted] = useState<string[]>([])
  const selected = interviewLessons.find(lesson => lesson.id === selectedId)!
  const visible = interviewLessons.filter(lesson => `${lesson.title} ${lesson.goal}`.toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi')))
  return <div className="study-layout"><aside className="study-nav"><Input aria-label="Tìm chuyên đề" placeholder="Tìm chuyên đề..." value={query} onChange={event => setQuery(event.target.value)} allowClear /><Progress percent={Math.round(completed.length / interviewLessons.length * 100)} /><p>Tiến độ trong phiên học này</p>{visible.map(lesson => <Button key={lesson.id} type={selectedId === lesson.id ? 'primary' : 'default'} onClick={() => setSelectedId(lesson.id)}>{completed.includes(lesson.id) ? '✓ ' : ''}{lesson.title}</Button>)}{!visible.length && <p>Không tìm thấy chuyên đề.</p>}</aside>
    {/* key reset trạng thái details khi chuyển bài, tránh mở sẵn đáp án của bài sau. */}
    <article className="lab-card lesson-content" key={selected.id}><Tag>{selected.level}</Tag><h3>{selected.title}</h3><p><strong>Mục tiêu:</strong> {selected.goal}</p>
      <h4>Giải thích và liên hệ dự án</h4>{selected.concepts.map(concept => <div key={concept.term}><h5>{concept.term}</h5><p>{concept.explanation}</p><p className="project-note">Trong dự án: {concept.project}</p></div>)}
      <h4>Code cần đọc và tự giải thích</h4><pre><code>{selected.code}</code></pre>
      <h4>Thực hành từng bước</h4><ol>{selected.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <h4>Lỗi thường gặp</h4><ul>{selected.pitfalls.map(item => <li key={item}>{item}</li>)}</ul>
      <h4>Phỏng vấn thử</h4>{selected.questions.map(item => <div key={item.question}><p><strong>{item.question}</strong></p><details><summary>Xem gợi ý trả lời sau khi tự trả lời</summary><p>{item.answer}</p><p><strong>Hỏi sâu:</strong> {item.followUp}</p></details></div>)}
      <h4>Tiêu chí hoàn thành</h4><ul>{selected.criteria.map(item => <li key={item}>{item}</li>)}</ul><a href={selected.source} target="_blank" rel="noreferrer">Đọc tài liệu chính thức</a><div className="lab-actions"><Button onClick={() => setCompleted(current => current.includes(selected.id) ? current.filter(id => id !== selected.id) : [...current, selected.id])}>{completed.includes(selected.id) ? 'Bỏ đánh dấu hoàn thành' : 'Đã hiểu và làm được'}</Button></div>
    </article></div>
}
