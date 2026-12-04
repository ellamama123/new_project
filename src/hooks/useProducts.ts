import { useEffect, useState } from 'react'
import type { Product } from '../data/products'
import { fetchProducts } from '../services/productApi'

// Discriminated union: error chỉ tồn tại ở trạng thái error, data ở success.
type Result =
  | { status: 'loading' }
  | { status: 'success'; data: Product[] }
  | { status: 'error'; message: string }

type Request = { query: string; shouldFail: boolean; id: number }

export function useProducts() {
  const [request, setRequest] = useState<Request>({ query: '', shouldFail: false, id: 0 })
  const [result, setResult] = useState<Result>({ status: 'loading' })

  // Thay request và loading trong sự kiện người dùng, không tạo effect chỉ để suy ra state.
  function search(query: string, shouldFail = false) {
    setResult({ status: 'loading' })
    setRequest(previous => ({ query, shouldFail, id: previous.id + 1 }))
  }

  useEffect(() => {
    const controller = new AbortController()
    // Debounce: gõ tiếp trong 350ms sẽ hủy timer, chưa gọi service.
    const timer = setTimeout(() => {
      void fetchProducts({
        query: request.query,
        shouldFail: request.shouldFail,
        signal: controller.signal,
        // Cố ý cho từ khóa ngắn trả chậm để thực hành request sai thứ tự.
        delayMs: request.query.length < 3 ? 1600 : 500,
      }).then(data => {
        if (!controller.signal.aborted) setResult({ status: 'success', data })
      }).catch((error: unknown) => {
        // Chủ động hủy không phải lỗi cần hiển thị cho người dùng.
        if (!controller.signal.aborted) {
          setResult({ status: 'error', message: error instanceof Error ? error.message : 'Lỗi không xác định' })
        }
      })
    }, 350)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [request])

  // Hook tái sử dụng logic; mỗi lần component gọi hook có state riêng, không phải global store.
  return { result, query: request.query, search }
}
