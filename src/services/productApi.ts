import { products, type Product } from '../data/products'

type FetchProductsOptions = {
  query?: string
  shouldFail?: boolean
  signal?: AbortSignal
  delayMs?: number
}

// Chuẩn hóa cả dữ liệu và từ khóa để tìm không dấu, không phân biệt hoa/thường.
function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
}

// API giả lập: không có HTTP request. Bên gọi phải xử lý Promise bị reject.
export function fetchProducts({ query = '', shouldFail = false, signal, delayMs = 1000 }: FetchProductsOptions = {}): Promise<Product[]> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason)
      return
    }
    const timerId = setTimeout(() => {
      // Thành công hoặc thất bại đều phải gỡ listener không còn dùng.
      signal?.removeEventListener('abort', handleAbort)
      if (shouldFail) {
        reject(new Error('Không thể tải sản phẩm. Hãy thử lại.'))
        return
      }
      resolve(products.filter(p => normalize(p.name).includes(normalize(query.trim()))).map(p => ({ ...p })))
    }, delayMs)

    function handleAbort() {
      // Hủy công việc và kết thúc Promise; chỉ clearTimeout sẽ để Promise pending mãi.
      clearTimeout(timerId)
      reject(signal?.reason)
    }
    signal?.addEventListener('abort', handleAbort, { once: true })
  })
}
