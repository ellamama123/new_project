import { useCounterStore } from '../stores/useCounterStore'
import { useShallow } from 'zustand/react/shallow'

function ProfileDemo() {
  const profile = useCounterStore((state) => state.profile)
  console.count('WholeProfile render')
  const setName = useCounterStore((state) => state.setName)
  const setCity = useCounterStore((state) => state.setCity)

  return (
    <section style={{ marginTop: 24 }}>
      <h3>Thực hành cập nhật object</h3>

      <p>Tên: {profile.name}</p>
      <p>Thành phố: {profile.city}</p>

      <div style={{ display: 'flex', gap: 12 }}>
        <button onClick={() => setName('Bình')}>
          Đổi tên thành Bình
        </button>

        <button onClick={() => setCity('Đà Nẵng')}>
          Đổi thành phố
        </button>
      </div>
    </section>
  )
}

function CounterValue() {
  const count = useCounterStore((state) => state.count)

  return (
    <p style={{ margin: '16px 0' }}>
      Giá trị hiện tại: {count}
    </p>
  )
}

function CounterControls() {
  const increment = useCounterStore((state) => state.increment)
  const decrement = useCounterStore((state) => state.decrement)
  const reset = useCounterStore((state) => state.reset)

  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <button onClick={decrement}>Giảm</button>
      <button onClick={increment}>Tăng</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

function ProfileSummaryDemo() {
  // Selector trả object mới: useShallow giữ kết quả nếu name/city chưa đổi.
  const { name, city } = useCounterStore(
    useShallow((state) => ({
      name: state.profile.name,
      city: state.profile.city,
    })),
  )

  // Log phục vụ bài học; StrictMode có thể gọi render thêm trong development.
  console.count('ProfileSummaryDemo render')

  return (
    <p>
      {name} đang sống tại {city}
    </p>
  )
}

export default function CounterDemo() {
  return (
    <section style={{ padding: 24 }}>
      <h2>Thực hành Zustand</h2>

      <CounterValue />
      <CounterControls />
      <ProfileDemo />
      <div style={{ marginTop: 24 }}>
        <h3>Thực hành selector và render</h3>
        <p>Mở Console, bấm đổi tên Bình hai lần. WholeProfile nhận object mới mỗi lần; ProfileSummary dùng useShallow nên không cập nhật do store nếu tên và thành phố vẫn như cũ. StrictMode có thể làm log thêm trong development.</p>

        <ProfileSummaryDemo />
      </div>
    </section>
  )
}