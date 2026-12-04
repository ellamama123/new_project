import { useRef, useState } from 'react'
import { Button } from 'antd'

export default function ReactStateLab() {
  const [count, setCount] = useState(0)
  const [snapshot, setSnapshot] = useState('Chưa thao tác')
  const clicks = useRef(0)

  function addUsingSnapshot() {
    // Ba lần đều tính từ cùng count của render hiện tại: yêu cầu thay bằng cùng một số.
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
    setSnapshot(`Closure đọc ${count}; kết quả dự kiến ${count + 1}`)
  }

  function addUsingUpdater() {
    // React xử lý từng updater trong hàng đợi: 0 → 1 → 2 → 3.
    setCount(previous => previous + 1)
    setCount(previous => previous + 1)
    setCount(previous => previous + 1)
    setSnapshot(`Closure vẫn đọc ${count}; kết quả dự kiến ${count + 3}`)
  }

  return <section className="lab-card">
    <h3>Snapshot, batching, closure và ref</h3>
    <p aria-live="polite">Count hiện tại: <strong>{count}</strong></p>
    <div className="lab-actions">
      <Button onClick={addUsingSnapshot}>Gọi setCount(count + 1) × 3</Button>
      <Button onClick={addUsingUpdater}>Gọi updater × 3</Button>
      <Button onClick={() => { setCount(0); setSnapshot('Đã reset') }}>Reset</Button>
    </div>
    <p>{snapshot}</p>
    <Button onClick={() => { clicks.current += 1; setSnapshot(`Đọc ref trong sự kiện: ${clicks.current}`) }}>Tăng ref và hiển thị qua state</Button>
    <details><summary>Vì sao ref khác state?</summary><p>Thay ref.current không tự render. Nút trên cố ý gọi setSnapshot để hiển thị giá trị. Ref thường giữ timer, DOM hoặc giá trị không dùng trực tiếp để dựng UI. Không dùng ref để thay thế state hiển thị.</p></details>
  </section>
}
