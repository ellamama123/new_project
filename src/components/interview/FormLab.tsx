import { useReducer } from 'react'
import { Button, Input } from 'antd'
import { formReducer, initialForm } from './formModel'

export default function FormLab() {
  const [state, dispatch] = useReducer(formReducer, initialForm)
  return <section className="lab-card"><h3>Controlled form và reducer thuần</h3><p>Gửi form rỗng, nhập email sai rồi sửa lại. Dữ liệu được giữ khi có lỗi. Đây là demo, không gửi API.</p>
    <form onSubmit={event => { event.preventDefault(); dispatch({ type: 'submit' }) }} noValidate>
      {(['name', 'email'] as const).map(field => <div className="form-field" key={field}>
        <label htmlFor={`lab-${field}`}>{field === 'name' ? 'Họ tên' : 'Email'}</label>
        <Input id={`lab-${field}`} type={field === 'email' ? 'email' : 'text'} value={state[field]} aria-invalid={!!state.errors[field]} aria-describedby={state.errors[field] ? `error-${field}` : undefined} onChange={event => dispatch({ type: 'change', field, value: event.target.value })} />
        {state.errors[field] && <p id={`error-${field}`} role="alert">{state.errors[field]}</p>}
      </div>)}
      <div className="lab-actions"><Button htmlType="submit" type="primary">Kiểm tra form</Button><Button onClick={() => dispatch({ type: 'reset' })}>Reset</Button></div>
      {state.submitted && <p role="status">Dữ liệu hợp lệ. Chưa gửi lên server.</p>}
    </form>
    <details><summary>State hiện tại</summary><pre>{JSON.stringify(state, null, 2)}</pre></details>
  </section>
}
