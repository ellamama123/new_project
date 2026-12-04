import { Alert, Button, Empty, Input, Spin } from 'antd'
import { useProducts } from '../hooks/useProducts'

export default function ProductApiDemo() {
  const { result, query, search } = useProducts()
  return (
    <section className="lab-card">
      <h3>API, debounce và cleanup</h3>
      <p>Gõ “ta”, đợi khoảng nửa giây rồi gõ “tai”. Lần tìm mới nhất quyết định kết quả; request cũ bị hủy.</p>
      {/* Controlled input: giá trị hiển thị và từ khóa gửi đi cùng một nguồn dữ liệu. */}
      <Input aria-label="Tìm kiếm trong bài API" placeholder="Thử: tai, ban phim, loa..." value={query} onChange={e => search(e.target.value)} allowClear />
      <div className="lab-actions">
        <Button onClick={() => search(query)}>Tải lại</Button>
        <Button danger onClick={() => search(query, true)}>Mô phỏng lỗi</Button>
        <Button onClick={() => search('khong-co-san-pham')}>Thử danh sách rỗng</Button>
      </div>
      <div aria-live="polite" aria-busy={result.status === 'loading'}>
        {result.status === 'loading' && <Spin tip={undefined} />}
        {result.status === 'loading' && <p>Đang chờ tìm kiếm / tải dữ liệu…</p>}
        {result.status === 'error' && <Alert type="error" showIcon title={result.message} action={<Button onClick={() => search(query)}>Thử lại</Button>} />}
        {result.status === 'success' && (result.data.length ? <ul>{result.data.map(p => <li key={p.id}>{p.name}</li>)}</ul> : <Empty description="Không tìm thấy sản phẩm" />)}
      </div>
      <details><summary>Cần giải thích được khi phỏng vấn</summary><p>Debounce giảm số lần gọi. Abort dừng tác vụ không cần. Kiểm tra signal trước setState tránh kết quả cũ. Với fetch thật phải kiểm tra response.ok; abort ở client không đảm bảo server hoàn tác công việc.</p></details>
    </section>
  )
}
