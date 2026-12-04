import { useEffect, useRef, useState } from 'react'
import { Button } from 'antd'

export default function EventLoopLab() {
  const [logs, setLogs] = useState<string[]>([])
  const runId = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => { runId.current += 1; clearTimeout(timer.current) }, [])
  function run() {
    // ID giúp bỏ qua microtask của lần thử cũ nếu người dùng chạy lại/unmount.
    const id = ++runId.current
    clearTimeout(timer.current)
    setLogs([])
    const log = (value: string) => { if (runId.current === id) setLogs(previous => [...previous, value]) }
    log('A — đồng bộ đầu tiên')
    timer.current = setTimeout(() => log('B — timer task'), 0)
    void Promise.resolve().then(() => log('C — Promise microtask'))
    log('D — đồng bộ cuối cùng')
  }
  return <section className="lab-card"><h3>Call stack → microtask → task</h3><p>Dự đoán A-B-C-D hay A-D-C-B trước khi bấm. Thứ tự log được lưu bằng updater nên không mất phần tử khi React batch.</p><Button onClick={run}>Chạy event loop</Button><ol aria-live="polite">{logs.map(log => <li key={log}>{log}</li>)}</ol><p>Timer 0ms không chạy ngay. Đây là thứ tự của ví dụ này, không phải cam kết mọi tác vụ mạng luôn có cùng thứ tự.</p></section>
}
