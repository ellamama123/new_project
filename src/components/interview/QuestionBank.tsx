import { useState } from 'react'
import { Input, Select, Empty } from 'antd'
import { interviewQuestions } from '../../data/interviewQuestions'

const categories = [...new Set(interviewQuestions.map(item => item.category))]
const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')

export default function QuestionBank() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  // Kết quả lọc là dữ liệu dẫn xuất, không cần state + effect để đồng bộ.
  const filtered = interviewQuestions.filter(item =>
    (category === 'all' || item.category === category) &&
    normalize(`${item.category} ${item.question} ${item.answer}`).includes(normalize(query.trim())),
  )
  return <section aria-label="Ngân hàng câu hỏi phỏng vấn">
    <p>Bộ câu hỏi thường gặp cho React middle, không phải danh sách tuyệt đối mọi câu hỏi. Hãy tự trả lời trước, rồi mở lời giải và giải thích ví dụ bằng lời của bạn.</p>
    <div className="lab-actions">
      <Input aria-label="Tìm câu hỏi" placeholder="Tìm câu hỏi, ví dụ: closure, API…" value={query} onChange={event => setQuery(event.target.value)} style={{ maxWidth: 440 }} />
      <Select aria-label="Chủ đề câu hỏi" value={category} onChange={setCategory} style={{ minWidth: 200 }} options={[{ value: 'all', label: 'Tất cả chủ đề' }, ...categories.map(value => ({ value, label: value }))]} />
    </div>
    <p role="status">Hiển thị {filtered.length}/{interviewQuestions.length} câu hỏi · {categories.length} chủ đề</p>
    <div className="question-list">{filtered.map(item => <details className="lab-card" key={item.question}>
      <summary>{interviewQuestions.indexOf(item) + 1}. {item.question} <small>— {item.category}</small></summary>
      <h4>Giải thích</h4><p>{item.answer}</p>
      <h4>Ví dụ minh họa</h4><pre><code>{item.example}</code></pre>
      <p><strong>Câu hỏi đào sâu:</strong> {item.followUp}</p>
      {item.source && <a href={item.source} target="_blank" rel="noreferrer">Tài liệu tham khảo chính thức</a>}
    </details>)}</div>
    {filtered.length === 0 && <Empty description="Không có câu hỏi phù hợp" />}
  </section>
}
