// Giáo trình tách khỏi UI: thêm bài học không cần sửa component hiển thị.
export type Lesson = {
  id: string
  title: string
  level: 'Nền tảng' | 'Middle'
  goal: string
  concepts: { term: string; explanation: string; project: string }[]
  code: string
  steps: string[]
  pitfalls: string[]
  questions: { question: string; answer: string; followUp: string }[]
  criteria: string[]
  source: string
}

export const interviewLessons: Lesson[] = [
  {
    id: 'javascript', title: '01. JavaScript: closure, tham chiếu, event loop', level: 'Nền tảng',
    goal: 'Dự đoán thứ tự thực thi và giải thích vì sao biến trong callback có thể mang giá trị cũ.',
    concepts: [
      { term: 'Closure', explanation: 'Hàm giữ quyền truy cập lexical environment nơi nó được tạo. Không phải closure luôn copy giá trị; trong React, mỗi lần render tạo các binding mới nên callback cũ nhìn binding của render cũ.', project: 'Trong ReactStateLab, handler đọc count của render hiện tại dù đã gọi setCount.' },
      { term: 'Tham chiếu và sao chép nông', explanation: 'Hai object có nội dung giống nhau vẫn có thể khác tham chiếu. Spread tạo object ngoài mới nhưng giữ tham chiếu của nested object nếu không sao chép riêng.', project: 'setCity phải sao chép profile. Sửa trực tiếp state.profile.city có thể làm selector không nhận ra thay đổi.' },
      { term: 'Event loop', explanation: 'Code đồng bộ chạy trên call stack. Khi stack trống, microtask như Promise.then được xử lý trước task timer tiếp theo. Timer 0ms không có nghĩa chạy ngay lập tức.', project: 'API giả lập trả Promise sau timer. await chỉ tạm dừng hàm async, không chặn người dùng thao tác.' },
    ],
    code: `console.log('A')
setTimeout(() => console.log('B'), 0) // Task: chờ sau microtasks
Promise.resolve().then(() => console.log('C')) // Microtask
console.log('D')
// Kết quả: A → D → C → B`,
    steps: ['Mở tab Event loop và bấm chạy. Trước khi xem log hãy tự ghi thứ tự dự đoán.', 'Giải thích vì sao B không xuất hiện trước C dù setTimeout được viết trước.', 'Đọc addUsingSnapshot trong ReactStateLab.tsx và chỉ ra binding count được dùng.'],
    pitfalls: ['Nói await làm cả JavaScript đứng lại.', 'Cho rằng spread sao chép sâu.', 'Cho rằng mọi closure đều giữ một bản copy bất biến của biến.'],
    questions: [{ question: 'Tại sao setTimeout(..., 0) không chạy ngay?', answer: 'Callback được xếp lịch thành task. Nó chỉ được xử lý khi stack hiện tại kết thúc và các microtask liên quan đã được xử lý. 0 là độ trễ yêu cầu tối thiểu, không phải thời điểm chạy chính xác.', followUp: 'Nếu liên tục tạo microtask mới thì timer và việc render có thể bị ảnh hưởng thế nào?' }],
    criteria: ['Giải thích đúng A-D-C-B.', 'Phân biệt giá trị nguyên thủy và tham chiếu.', 'Nêu được ví dụ closure gắn với dự án.'],
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model',
  },
  {
    id: 'state', title: '02. React: render, snapshot và batching', level: 'Nền tảng',
    goal: 'Phân biệt yêu cầu cập nhật state, chạy render và commit thay đổi vào DOM.',
    concepts: [
      { term: 'Snapshot', explanation: 'Một lần render nhận một bộ giá trị state. Setter không gán lại biến trong handler đang chạy; React sẽ cung cấp giá trị mới trong render tiếp theo.', project: 'Nút gọi setCount(count + 1) ba lần chỉ tăng một đơn vị.' },
      { term: 'Updater và batching', explanation: 'Updater nhận kết quả state trước trong hàng đợi. React có thể gom nhiều cập nhật để tránh render trung gian; gom cập nhật không có nghĩa bỏ mất các updater.', project: 'Ba updater lần lượt tính n+1 nên tổng cộng tăng 3.' },
      { term: 'Render và commit', explanation: 'Render tính cây UI, cần thuần và có thể được gọi lại. Commit áp dụng thay đổi. Không gọi API hoặc mutate dữ liệu dùng chung trong thân render.', project: 'console.count chỉ để học; không dùng số lần log development như số lần DOM thay đổi.' },
    ],
    code: `// Khi count = 0:
setCount(count + 1) // Thay bằng 1
setCount(n => n + 1) // 1 → 2
setCount(count + 1) // Thay bằng 1 lần nữa
// Kết quả cuối: 1, không phải 3.
// Updater phải thuần: không gửi API hay ghi storage bên trong.`,
    steps: ['Mở State & closure. Reset trước mỗi phép thử.', 'Chạy ba setter dùng snapshot: UI tăng 1, snapshot vẫn ghi số cũ.', 'Reset rồi chạy ba updater: UI tăng 3.', 'Đọc ví dụ hàng đợi hỗn hợp phía trên và giải thích từng bước.'],
    pitfalls: ['Chỉ giải thích “setState async” mà không nói đến snapshot/hàng đợi.', 'Dùng state thứ hai lưu total dù có thể tính từ cart.', 'Mutate props hoặc tạo side effect trong render.'],
    questions: [{ question: 'Tại sao console.log(count) sau setter vẫn cũ?', answer: 'Setter yêu cầu render với state mới. Biến count trong handler vẫn thuộc render đã tạo handler đó. Đó là snapshot và closure, không phải React chưa nhận lệnh.', followUp: 'Tại sao Zustand getState() ngay sau action có thể mới, còn biến từ hook vẫn cũ?' }],
    criteria: ['Giải thích +1 và +3 bằng hàng đợi.', 'Phân biệt render với thay DOM.', 'Chọn đúng functional updater khi phụ thuộc state trước.'],
    source: 'https://react.dev/learn/queueing-a-series-of-state-updates',
  },
  {
    id: 'effects', title: '03. Effect, dependency và cleanup', level: 'Middle',
    goal: 'Biết khi nào cần effect và xử lý tài nguyên đúng vòng đời, kể cả StrictMode.',
    concepts: [
      { term: 'Đồng bộ hệ thống bên ngoài', explanation: 'Effect phù hợp với subscription, timer, kết nối và tải dữ liệu. Hành động do click thường đặt trong handler; giá trị tính được thì tính trong render.', project: 'useProducts dùng effect để quản lý timer và controller. Tổng tiền cửa hàng tính trực tiếp từ cart.' },
      { term: 'Dependency', explanation: 'Dependency so sánh bằng Object.is. Object mới mỗi render có thể chạy effect lại; không bỏ dependency chỉ để che loop, hãy sửa cấu trúc dữ liệu hoặc nơi tạo object.', project: 'request chỉ thay khi gọi search. Effect phụ thuộc request và dọn lần cũ trước lần mới.' },
      { term: 'Cleanup', explanation: 'Cleanup đóng tài nguyên thuộc lần setup đó. Chạy khi unmount và trước setup mới khi dependency đổi. StrictMode development có thêm chu kỳ kiểm tra.', project: 'Chuyển khỏi tab API khi loading sẽ hủy timer/request do Tabs unmount panel ẩn.' },
    ],
    code: `useEffect(() => {
  const controller = new AbortController() // Mỗi setup có controller riêng
  void loadData(controller.signal)
  return () => controller.abort() // Đóng tác vụ thuộc setup này
}, [query])
// loadData phải xử lý reject và không setState cho lần tải đã bị hủy.
// Không viết useEffect(async () => ...) vì callback cần trả cleanup, không phải Promise.`,
    steps: ['Mở API & cleanup, nhập từ khóa rồi chuyển ngay sang tab khác.', 'Đọc cleanup trong src/hooks/useProducts.ts: vì sao cần cả clearTimeout và abort?', 'Mở lại tab API: hook có state mới và controller mới, không dùng signal đã hủy.'],
    pitfalls: ['Hiểu cleanup chỉ chạy khi unmount.', 'Tắt StrictMode để che lỗi cleanup.', 'Dùng effect để set một giá trị chỉ được suy ra từ props.', 'Bỏ dependency làm callback dùng dữ liệu cũ.'],
    questions: [{ question: 'Tại sao effect chạy hai lần trong development?', answer: 'StrictMode có thể chạy thêm setup-cleanup-setup để phát hiện thiếu cleanup. Cần làm setup và cleanup đối xứng; không dùng một ref để che lần setup kiểm tra.', followUp: 'Subscription chưa unsubscribe sẽ tạo biểu hiện gì khi component được mount lại?' }],
    criteria: ['Mô tả setup/cleanup theo từng lần request.', 'Không nhầm [] với cơ chế đảm bảo chỉ chạy đúng một lần trong mọi hoàn cảnh.', 'Giải thích dependency thay vì tắt ESLint.'],
    source: 'https://react.dev/reference/react/useEffect',
  },
  {
    id: 'api', title: '04. API: race condition, debounce và lỗi', level: 'Middle',
    goal: 'Đảm bảo kết quả tìm kiếm mới nhất được hiển thị và người dùng có đường phục hồi khi lỗi.',
    concepts: [
      { term: 'Race condition', explanation: 'A được gửi trước B nhưng hoàn tất sau B. Nếu mọi response đều setState, A cũ có thể ghi đè kết quả B. Cần gắn kết quả với lần tải còn hiệu lực.', project: 'Service cho từ khóa ngắn trả chậm. Hook dùng controller riêng và guard trước cập nhật.' },
      { term: 'Debounce không phải cancellation', explanation: 'Debounce trì hoãn bắt đầu tới khi người dùng ngừng gõ. Abort yêu cầu dừng công việc đã bắt đầu. Guard bảo vệ kết quả nếu tác vụ không hỗ trợ hủy hoặc đã resolve.', project: 'Timer 350ms là debounce; timer 500/1600ms trong service mô phỏng độ trễ API.' },
      { term: 'Error model', explanation: 'fetch không tự reject với HTTP 500; phải kiểm tra response.ok. JSON parse chỉ kiểm tra cú pháp JSON, không đảm bảo Product[]. Cần validation runtime.', project: 'Result là discriminated union để không có trạng thái success nhưng thiếu data.' },
    ],
    code: `const response = await fetch('/api/products', { signal })
if (!response.ok) throw new Error('HTTP ' + response.status)
const raw: unknown = await response.json()
// Kiểm tra raw bằng type guard/schema trước khi dùng như Product[].
// Không dùng "as Product[]" để thay thế validation.
// Đây là ví dụ API thật, dự án hiện vẫn dùng service giả lập.`,
    steps: ['Gõ “ta”, đợi khoảng 500ms để request bắt đầu, rồi gõ “tai”. Kết quả cuối phải khớp “tai”.', 'Bấm Mô phỏng lỗi: phải hiện thông báo và nút Thử lại.', 'Bấm Thử lại: lỗi cũ biến mất, có loading rồi dữ liệu.', 'Bấm Thử danh sách rỗng: hiện empty, không phải thông báo lỗi.'],
    pitfalls: ['Để lỗi cũ hiện sau lần request mới.', 'Chỉ clearTimeout nhưng không reject khiến Promise pending mãi.', 'Retry mọi POST có thể tạo đơn hàng trùng; cần thiết kế idempotency với backend.', 'Cho rằng abort ở client hoàn tác được tác vụ server.'],
    questions: [{ question: 'Nếu backend không hỗ trợ hủy thì làm sao tránh race?', answer: 'Dùng request ID hoặc cờ ignore theo mỗi effect. Trước setState, chỉ chấp nhận response của lần tải còn hiệu lực. Dữ liệu cũ bị bỏ qua dù mạng vẫn tiếp tục.', followUp: 'Khi nào nên dùng thư viện cache như TanStack Query thay vì tự viết hook?' }],
    criteria: ['Phân biệt debounce/abort/guard.', 'Có đủ loading, success, empty, error và retry.', 'Không tuyên bố mock API là kết nối backend thật.'],
    source: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal',
  },
  {
    id: 'zustand', title: '05. Zustand: selector và dữ liệu lưu lâu dài', level: 'Middle',
    goal: 'Chọn phạm vi subscription đúng và khôi phục dữ liệu lưu mà không tin mù quáng storage.',
    concepts: [
      { term: 'Hook và getState', explanation: 'Hook với selector đăng ký cập nhật UI. getState chỉ đọc ngay lúc gọi. Store ngoài React cập nhật đồng bộ nhưng biến của render hiện tại vẫn là snapshot.', project: 'CounterValue đọc count; CartDrawer đọc cart; action dùng updater để tạo object mới.' },
      { term: 'useShallow', explanation: 'Giữ kết quả selector khi các trường ở cấp đầu bằng nhau. Nếu chọn profile nguyên object thì object mới vẫn bị coi là thay đổi; chọn name/city nguyên thủy sẽ tránh trường hợp đó.', project: 'Trong demo, bấm cùng một thành phố hai lần và xem console của hai component.' },
      { term: 'Persist và validation', explanation: 'partialize chọn trường lưu. merge ghép dữ liệu vào state hiện tại. migrate xử lý schema khác phiên bản. Không lưu hàm hay mặc định tin số lượng/giá từ localStorage.', project: 'useCartStore có sanitizeCart và merge. Migration là kiến thức mở rộng, chưa bật version mới trong store hiện tại.' },
    ],
    code: `const name = useCounterStore(s => s.profile.name)
// Selector hẹp: city đổi không trực tiếp yêu cầu component này render.
const profile = useCounterStore(s => s.profile)
// Object profile mới sẽ làm subscription này nhận thay đổi.
set(s => ({ profile: { ...s.profile, city: 'Huế' } }))
// set merge cấp ngoài; spread giữ name trong object lồng nhau.`,
    steps: ['Mở tab Zustand; đổi city lần đầu, rồi bấm lại cùng city.', 'Console: WholeProfile có log thêm, ProfileSummary không có thay đổi subscription nếu name/city giống cũ.', 'Thêm sản phẩm ở cửa hàng, reload và xem nova-cart trong Application → Local Storage.', 'Đọc sanitizeCart để thấy số âm, số lẻ và chuỗi bị loại.'],
    pitfalls: ['Selector trả object mới trong v5 mà không ổn định kết quả.', 'Lưu cart ở cả useState lẫn store tạo hai nguồn dữ liệu.', 'getState trong JSX không làm UI tự theo dõi.', 'Persist không đồng bộ đa thiết bị và không phải cơ sở dữ liệu tin cậy.'],
    questions: [{ question: 'clearStorage có reset UI ngay không?', answer: 'Không tự reset state đang ở bộ nhớ. Cần action reset state nếu muốn UI đổi. Persist có thể ghi dữ liệu lại khi store cập nhật sau đó.', followUp: 'Khi đổi tài khoản, bạn sẽ xử lý giỏ hàng lưu và thông tin người dùng thế nào?' }],
    criteria: ['Chỉ ra source of truth của cart.', 'Phân biệt persist hydration và React hydration.', 'Giải thích useShallow không phải deep equal.'],
    source: 'https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data',
  },
  {
    id: 'performance', title: '06. Hiệu năng, key và memoization', level: 'Middle',
    goal: 'Tìm nguyên nhân chậm trước khi thêm memo và nhận diện vấn đề identity trong danh sách.',
    concepts: [
      { term: 'Đo trước', explanation: 'Dùng React DevTools Profiler xác định component, nguyên nhân và thời gian commit. Dev StrictMode hoặc log không thay thế phép đo production.', project: 'Storefront hiện chứa nhiều phần nên cart đổi có thể tính lại filter/sort. Đo trước khi tách hoặc memo hóa.' },
      { term: 'memo/useMemo/useCallback', explanation: 'memo tối ưu render theo props; useMemo cache phép tính; useCallback ổn định hàm. Cả ba không sửa được mutation hoặc stale closure.', project: 'Callback mới truyền vào ProductCard có thể làm memo mất tác dụng; chỉ tối ưu nếu chi phí đáng kể.' },
      { term: 'Key và identity', explanation: 'React kết hợp vị trí, type và key để nhận diện component. Key index dễ ghép state local với sai sản phẩm sau sắp xếp. Key ngẫu nhiên gây remount.', project: 'Danh sách sản phẩm dùng p.id. Việc đổi thứ tự không được làm ô nhập gắn sang sản phẩm khác.' },
    ],
    code: `const visible = useMemo(
  () => products.filter(p => p.name.includes(query)),
  [products, query], // Bỏ query sẽ tạo kết quả cũ
)
// Chỉ cần nếu phép lọc thực sự tốn kém hoặc cần ổn định tham chiếu.
// Bản hiện tại chỉ có 6 sản phẩm: chưa cần tối ưu máy móc.`,
    steps: ['Mở React DevTools Profiler và ghi một thao tác thêm hàng.', 'Xác định Storefront và phần nào render theo. Đừng suy đoán từ cảm giác.', 'Đề xuất tách một component có props nhỏ, đo lại trước/sau.', 'Giải thích vì sao nút dùng p.id làm key còn danh sách đảo thứ tự không nên dùng index.'],
    pitfalls: ['Bọc mọi thứ trong memo mà không đo.', 'Tạo useMemo thiếu dependency để giữ cache mãi.', 'Đặt fetch hoặc setState trong useMemo.', 'Dùng Math.random làm key.'],
    questions: [{ question: 'memo có chặn mọi render không?', answer: 'Không. State hoặc context mà component sử dụng vẫn có thể kích hoạt render. memo chủ yếu giúp bỏ qua cập nhật từ parent khi props không đổi, và chỉ là tối ưu.', followUp: 'Nếu đã dùng memo mà vẫn chậm, bạn kiểm tra network, ảnh hay tính toán thế nào?' }],
    criteria: ['Nêu metric và phép đo.', 'Phân biệt key và prop thông thường.', 'Biết khi không cần memo.'],
    source: 'https://react.dev/reference/react/memo',
  },
  {
    id: 'forms', title: '07. TypeScript, form và useReducer', level: 'Middle',
    goal: 'Mô hình hóa trạng thái hợp lệ và xử lý form có nhiều hành động mà không mutate dữ liệu.',
    concepts: [
      { term: 'Discriminated union', explanation: 'Một trường phân biệt như status giúp TypeScript thu hẹp kiểu. success có data, error có message; tránh nhiều boolean mâu thuẫn.', project: 'Result trong useProducts.ts giúp JSX đọc result.data chỉ khi status === success.' },
      { term: 'Reducer thuần', explanation: 'Reducer nhận state/action, trả state mới. Không gọi API, timer, random hay ghi storage trong reducer. Có thể test như hàm thông thường.', project: 'Tab Form & reducer dùng action change, submit, reset. Validation do hàm thuần thực hiện.' },
      { term: 'Controlled và accessibility', explanation: 'Input lấy value từ state; onChange gửi giá trị mới. Label, thông báo lỗi liên kết aria-describedby và button thực giúp người dùng bàn phím/trình đọc màn hình.', project: 'Form demo gắn htmlFor/id, aria-invalid, role=alert và giữ dữ liệu khi validate thất bại.' },
    ],
    code: `type Result =
  | { status: 'loading' }
  | { status: 'success'; data: Product[] }
  | { status: 'error'; message: string }

if (result.status === 'success') {
  // TypeScript biết data tồn tại ở nhánh này.
  console.log(result.data.length)
}`,
    steps: ['Mở Form & reducer, gửi form rỗng: có lỗi tương ứng từng trường.', 'Nhập email sai định dạng: lỗi còn; tên hợp lệ không bị xóa.', 'Nhập dữ liệu hợp lệ: hiện xác nhận demo, không gửi server.', 'Dùng Tab/Shift+Tab/Enter để thao tác toàn bộ form.'],
    pitfalls: ['Dùng as để ép JSON thành kiểu và nghĩ đã validate.', 'Đổi input từ undefined sang string gây controlled/uncontrolled.', 'Chỉ đổi màu viền mà không có thông báo lỗi.', 'Cho rằng kiểm tra client thay thế kiểm tra backend.'],
    questions: [{ question: 'Khi nào dùng reducer thay useState?', answer: 'Khi nhiều action liên quan tới cùng state, cần quy tắc chuyển trạng thái tập trung và dễ test. Không cần reducer cho một modal boolean đơn giản.', followUp: 'Bạn đặt submit API ở đâu để reducer vẫn thuần?' }],
    criteria: ['Thu hẹp unknown trước khi dùng.', 'Reducer không side effect.', 'Form dùng được bằng bàn phím.'],
    source: 'https://react.dev/learn/extracting-state-logic-into-a-reducer',
  },
  {
    id: 'delivery', title: '08. Testing, bảo mật và CI/CD', level: 'Middle',
    goal: 'Giải thích được chất lượng của bản phát hành và giới hạn của các kiểm tra hiện có.',
    concepts: [
      { term: 'Các lớp test', explanation: 'Unit test kiểm tra logic thuần/store. Component test kiểm tra hành vi và accessibility. E2E kiểm tra luồng trên trình duyệt. Không có lớp nào thay thế tất cả lớp khác.', project: 'Test reducer với dữ liệu rỗng/hợp lệ; test API reject/abort; E2E thêm giỏ rồi reload. Hiện có script test logic, chưa có E2E.' },
      { term: 'Biên tin cậy', explanation: 'Trình duyệt không giữ bí mật an toàn cho logic server. Dữ liệu VITE_* được đưa vào bundle; không đặt private key/token server ở đó. Backend phải xác minh quyền, giá và tồn kho.', project: 'Giỏ demo chỉ giữ ID và quantity. VPS đang HTTP, chưa phù hợp dữ liệu tài khoản/thanh toán thật.' },
      { term: 'Chất lượng triển khai', explanation: 'CI kiểm tra code; CD triển khai sau CI. Branch rules ngăn merge, needs ngăn job deploy. Rollback image phục hồi ứng dụng nhưng không tự hoàn tác dữ liệu database.', project: 'Docker build theo commit; Nginx VPS chuyển cổng 80 vào container 8080. Volume node_modules dev khác image production.' },
    ],
    code: `// Test phải mô tả hành vi, không chỉ gọi hàm rồi kiểm tra có chạy.
// Arrange: cart có sản phẩm 1 số lượng 2.
// Act: updateQuantity(1, -1).
// Assert: số lượng vẫn 2, sản phẩm khác không đổi.
// Với API: request cũ bị abort không được ghi đè request mới.`,
    steps: ['Chạy pnpm test cho logic bài tập, pnpm lint và pnpm build.', 'Đọc log CI: phân biệt job check thất bại với deploy thất bại.', 'Nêu cách kiểm tra UI sau healthcheck HTTP 200.', 'Thực hành rollback chỉ trên môi trường cho phép, không chạy lệnh production trong bài học.'],
    pitfalls: ['Có test pass nghĩa là không còn bug.', 'Dùng secrets trong frontend hoặc commit private key.', 'Rollback code đồng nghĩa rollback database.', 'Chỉ kiểm tra build mà không kiểm tra tương tác người dùng.'],
    questions: [{ question: 'CI xanh nhưng website lỗi thì điều tra thế nào?', answer: 'Kiểm tra commit/image đang chạy, log container và Nginx, network/API/env, console trình duyệt rồi tái hiện. Nếu ảnh hưởng người dùng thì cân nhắc rollback bản đã xác minh, sau đó bổ sung test cho lỗi vừa gặp.', followUp: 'Bạn sẽ chọn những test tối thiểu nào để bảo vệ luồng đặt hàng?' }],
    criteria: ['Phân biệt check code và healthcheck.', 'Giải thích giới hạn của mock và tests.', 'Có kế hoạch quan sát và rollback.'],
    source: 'https://docs.docker.com/reference/cli/docker/compose/up/',
  },
]
