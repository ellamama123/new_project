import { Tabs } from 'antd'
import CounterDemo from '../CounterDemo'
import ProductApiDemo from '../ProductApiDemo'
import ReactStateLab from './ReactStateLab'
import EventLoopLab from './EventLoopLab'
import FormLab from './FormLab'
import StudyGuide from './StudyGuide'
import QuestionBank from './QuestionBank'
import Quiz from './Quiz'
import './interview.css'

export default function InterviewHub() {
  return <section className="interview-hub" aria-label="Khu vực ôn phỏng vấn React">
    <div className="interview-heading"><span>REACT · TYPESCRIPT · MIDDLE LEVEL</span><h2>Góc thực hành phỏng vấn</h2><p>Đọc kiến thức → dự đoán kết quả → chạy ví dụ → tự trả lời câu hỏi và giải thích tradeoff.</p></div>
    {/* Unmount panel ẩn giúp quan sát cleanup; state local của bài học cũng reset khi đổi tab. */}
    <Tabs defaultActiveKey="quiz" destroyOnHidden items={[
      { key: 'quiz', label: 'Trắc nghiệm A/B/C', children: <Quiz /> },
      { key: 'overview', label: 'Giáo trình chi tiết', children: <StudyGuide /> },
      { key: 'questions', label: 'Ngân hàng câu hỏi', children: <QuestionBank /> },
      { key: 'react', label: 'State & closure', children: <ReactStateLab /> },
      { key: 'event-loop', label: 'Event loop', children: <EventLoopLab /> },
      { key: 'zustand', label: 'Zustand & selector', children: <CounterDemo /> },
      { key: 'api', label: 'API & cleanup', children: <ProductApiDemo /> },
      { key: 'form', label: 'Form & reducer', children: <FormLab /> },
    ]} />
  </section>
}
