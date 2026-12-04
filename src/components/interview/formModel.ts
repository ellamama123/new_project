export type FormState = {
  name: string
  email: string
  errors: { name?: string; email?: string }
  submitted: boolean
}
export type FormAction =
  | { type: 'change'; field: 'name' | 'email'; value: string }
  | { type: 'submit' }
  | { type: 'reset' }
export const initialForm: FormState = { name: '', email: '', errors: {}, submitted: false }

// Hàm thuần: cùng đầu vào luôn cho cùng kết quả, dễ unit test.
export function validateForm(name: string, email: string): FormState['errors'] {
  const errors: FormState['errors'] = {}
  if (name.trim().length < 2) errors.name = 'Tên cần ít nhất 2 ký tự.'
  // Đây là kiểm tra định dạng cơ bản, không xác minh email thật sự tồn tại.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Nhập email hợp lệ.'
  return errors
}
export function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'change':
      return { ...state, [action.field]: action.value, submitted: false, errors: { ...state.errors, [action.field]: undefined } }
    case 'submit': {
      const errors = validateForm(state.name, state.email)
      return { ...state, errors, submitted: Object.keys(errors).length === 0 }
    }
    case 'reset':
      return initialForm
  }
}
