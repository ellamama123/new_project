// Mỗi câu có một đáp án đúng đầu tiên; quizModel đảo vị trí khi hiển thị.
// Dùng nội dung câu hỏi làm khóa để không gán nhầm khi đổi thứ tự ngân hàng.
export const quizOptions = [
  {
    "question": "var, let và const khác nhau thế nào?",
    "options": [
      "const cấm gán lại binding, không làm object bất biến",
      "const tự đóng băng toàn bộ object",
      "let có function scope giống var"
    ]
  },
  {
    "question": "Closure là gì và stale closure xảy ra khi nào?",
    "options": [
      "Closure giữ quyền truy cập lexical scope nơi hàm được tạo",
      "Closure luôn đọc state của render mới nhất",
      "Closure chỉ xuất hiện trong async function"
    ]
  },
  {
    "question": "Thứ tự Promise, setTimeout và code đồng bộ?",
    "options": [
      "Code đồng bộ → Promise microtask → timer trong ví dụ này",
      "Timer 0ms chạy trước code đồng bộ",
      "Promise.then luôn chạy sau setTimeout"
    ]
  },
  {
    "question": "Spread, shallow copy và deep copy?",
    "options": [
      "Spread chỉ sao chép nông",
      "Spread luôn sao chép sâu mọi tầng",
      "Spread khiến object gốc bất biến"
    ]
  },
  {
    "question": "Promise.all và Promise.allSettled khác gì?",
    "options": [
      "all reject khi một đầu vào reject; allSettled chờ kết quả tất cả",
      "allSettled reject ngay khi một đầu vào reject",
      "all tự hủy mọi tác vụ khác khi có một lỗi"
    ]
  },
  {
    "question": "Debounce và throttle khác gì?",
    "options": [
      "Debounce chờ khoảng yên; throttle giới hạn tần suất",
      "Debounce và throttle đều tự hủy HTTP cũ",
      "Throttle chỉ chạy sau khi người dùng ngừng thao tác"
    ]
  },
  {
    "question": "any và unknown khác nhau thế nào?",
    "options": [
      "unknown cần kiểm tra kiểu trước khi dùng; any bỏ kiểm tra",
      "unknown cho phép gọi mọi property như any",
      "any tự validate dữ liệu API lúc runtime"
    ]
  },
  {
    "question": "Discriminated union giúp gì cho state API?",
    "options": [
      "Union theo status giúp narrow dữ liệu hợp lệ cho từng trạng thái",
      "Union tự ngăn API trả JSON sai ở runtime",
      "Union buộc mọi trạng thái có cùng dữ liệu"
    ]
  },
  {
    "question": "Generic dùng để làm gì?",
    "options": [
      "Generic giữ quan hệ kiểu giữa các đầu vào và đầu ra",
      "Generic tự chuyển mọi giá trị về đúng kiểu runtime",
      "Generic chỉ là tên khác của any"
    ]
  },
  {
    "question": "Partial, Pick, Omit và Record?",
    "options": [
      "Các utility type biến đổi kiểu ở compile time",
      "Omit tự xóa property khỏi object runtime",
      "Partial tự thêm giá trị mặc định cho property"
    ]
  },
  {
    "question": "React render lại khi nào?",
    "options": [
      "State, context hoặc parent render có thể khiến component render",
      "React chỉ render lại khi DOM đã đổi",
      "Mỗi render lại luôn tạo mới toàn bộ DOM"
    ]
  },
  {
    "question": "Gọi setCount(count + 1) ba lần được bao nhiêu?",
    "options": [
      "Tăng 1 nếu ba lời gọi cùng đọc count của một render",
      "Tăng 3 vì mỗi setter đổi biến count ngay",
      "Không tăng vì React loại bỏ mọi setter trùng nhau"
    ]
  },
  {
    "question": "Props và state khác gì? Khi nào lift state up?",
    "options": [
      "Đưa state dùng chung tới cha chung phù hợp",
      "Mỗi con giữ bản sao riêng rồi dùng effect đồng bộ",
      "Con nên mutate trực tiếp props để cập nhật cha"
    ]
  },
  {
    "question": "Tại sao không mutate state?",
    "options": [
      "Tạo tham chiếu mới giúp React nhận biết thay đổi và giữ snapshot",
      "Mutate an toàn nếu gọi setter với cùng object",
      "Phải deep clone toàn bộ state ở mọi lần cập nhật"
    ]
  },
  {
    "question": "Key có tác dụng gì? Vì sao tránh index?",
    "options": [
      "Key ổn định giúp giữ đúng identity khi đổi thứ tự",
      "Index luôn là key tốt nhất khi danh sách được sort",
      "Key cần ngẫu nhiên mới ở mỗi render"
    ]
  },
  {
    "question": "Controlled và uncontrolled input?",
    "options": [
      "Controlled dùng value từ state và onChange để cập nhật",
      "defaultValue làm input luôn đồng bộ với state mới",
      "Controlled nghĩa là không cần onChange khi cho phép gõ"
    ]
  },
  {
    "question": "useEffect khác event handler thế nào?",
    "options": [
      "Effect đồng bộ hệ thống bên ngoài; handler xử lý tương tác cụ thể",
      "Mọi tính toán dữ liệu dẫn xuất nên đặt trong effect",
      "Gửi đơn hàng nên tự chạy mỗi lần component mount"
    ]
  },
  {
    "question": "Dependency array và cleanup hoạt động ra sao?",
    "options": [
      "Cleanup trước setup mới khi dependency đổi và khi unmount",
      "Cleanup chỉ chạy khi đóng trình duyệt",
      "Bỏ dependency luôn giúp effect dùng state mới nhất"
    ]
  },
  {
    "question": "useRef khác useState?",
    "options": [
      "Đổi ref.current không tự kích hoạt render",
      "Đổi ref.current tự render như setState",
      "Ref chỉ lưu được DOM node"
    ]
  },
  {
    "question": "useMemo và useCallback?",
    "options": [
      "useMemo giữ kết quả; useCallback giữ tham chiếu hàm",
      "useCallback tự chạy hàm khi dependency đổi",
      "useMemo bảo đảm không bao giờ tính lại"
    ]
  },
  {
    "question": "useReducer dùng khi nào?",
    "options": [
      "Reducer phù hợp nhiều chuyển trạng thái liên quan",
      "Reducer tự lưu state vào localStorage",
      "Reducer bắt buộc cho mọi input đơn giản"
    ]
  },
  {
    "question": "Custom hook có chia sẻ state không?",
    "options": [
      "Custom hook chia sẻ logic; mỗi lần gọi có state riêng trừ nguồn dùng chung",
      "Mọi component gọi cùng hook tự chia sẻ cùng useState",
      "Custom hook không được gọi hook khác"
    ]
  },
  {
    "question": "fetch gặp HTTP 500 có vào catch không?",
    "options": [
      "fetch thường resolve với HTTP 500; cần kiểm tra response.ok",
      "HTTP 500 luôn tự làm fetch reject",
      "fetch tự retry HTTP 500 cho tới khi thành công"
    ]
  },
  {
    "question": "Làm sao xử lý race condition tìm kiếm?",
    "options": [
      "Hủy tác vụ hỗ trợ hủy và guard để kết quả cũ không ghi đè",
      "Chỉ debounce là đủ ngăn mọi response đảo thứ tự",
      "Request gửi sau luôn trả về sau"
    ]
  },
  {
    "question": "AbortController có hủy Promise bất kỳ không?",
    "options": [
      "Abort chỉ có tác dụng khi tác vụ hỗ trợ và xử lý signal",
      "AbortController tự hủy mọi Promise JavaScript",
      "Abort bảo đảm server chưa thực hiện side effect"
    ]
  },
  {
    "question": "Client state và server state khác gì?",
    "options": [
      "Server state cần đồng bộ/cache; client state do UI quản lý",
      "Copy API vào Zustand là tự có invalidation",
      "Mọi state đều nên đưa vào cùng một global store"
    ]
  },
  {
    "question": "Optimistic update là gì?",
    "options": [
      "Cập nhật UI trước kết quả server, có rollback hoặc reconcile",
      "Cập nhật UI trước nghĩa là không cần xử lý lỗi server",
      "Optimistic update bảo đảm request thành công"
    ]
  },
  {
    "question": "Selector, getState và subscribe khác nhau?",
    "options": [
      "Selector chọn dữ liệu; getState đọc tức thời; subscribe nghe thay đổi",
      "getState tự đăng ký React render lại",
      "subscribe không bao giờ cần unsubscribe"
    ]
  },
  {
    "question": "useShallow giải quyết vấn đề gì?",
    "options": [
      "useShallow so sánh nông kết quả selector",
      "useShallow so sánh sâu mọi object lồng nhau",
      "useShallow ngăn mọi render do state hoặc context"
    ]
  },
  {
    "question": "Persist, merge và migrate chạy khi nào?",
    "options": [
      "Persist khôi phục storage; migrate xử lý version; merge kết hợp state",
      "partialize tự validate dữ liệu storage",
      "Persist tự đồng bộ dữ liệu giữa mọi thiết bị"
    ]
  },
  {
    "question": "Khi nào dùng Context, Zustand hoặc props?",
    "options": [
      "Chọn theo phạm vi và vòng đời; input tạm thường giữ local",
      "Mọi input nên lưu global để tránh props",
      "Context luôn tối ưu hơn selector của external store"
    ]
  },
  {
    "question": "SSR và hydration có rủi ro gì?",
    "options": [
      "HTML đầu tiên cần nhất quán; tránh store người dùng dùng chung giữa request",
      "Server luôn có window.localStorage",
      "Persist hydration và React hydration là cùng một việc"
    ]
  },
  {
    "question": "React.memo có luôn làm app nhanh hơn?",
    "options": [
      "memo có chi phí so sánh; cần đo lợi ích",
      "memo ngăn render do state của chính component",
      "memo luôn làm ứng dụng nhanh hơn"
    ]
  },
  {
    "question": "Làm gì với danh sách 10.000 sản phẩm?",
    "options": [
      "Đo bottleneck rồi cân nhắc phân trang, virtualization và tối ưu ảnh",
      "useMemo tự giảm số DOM node xuống vùng nhìn thấy",
      "Render đủ 10.000 hàng luôn nhanh hơn phân trang"
    ]
  },
  {
    "question": "Code splitting, lazy và Suspense?",
    "options": [
      "lazy tải component; Suspense hiển thị fallback khi suspend",
      "Suspense tự xử lý mọi fetch trong useEffect",
      "lazy tự bắt mọi lỗi tải chunk"
    ]
  },
  {
    "question": "Unit, component và E2E test nên phân chia thế nào?",
    "options": [
      "Phân lớp test theo hành vi và rủi ro",
      "Coverage 100% chứng minh không còn bug",
      "Chỉ cần unit test là đủ xác minh mọi tích hợp"
    ]
  },
  {
    "question": "Test async và race condition thế nào?",
    "options": [
      "Điều khiển thứ tự resolve để assert kết quả mới không bị ghi đè",
      "Sleep cố định thật lâu là cách duy nhất test race",
      "Chỉ cần test một request success để chứng minh không có race"
    ]
  },
  {
    "question": "Làm form accessible cần gì?",
    "options": [
      "Label, thông báo lỗi và tương tác bàn phím rõ ràng",
      "Placeholder thay thế đầy đủ label cho mọi trường",
      "div có onClick tự có hành vi bàn phím như button"
    ]
  },
  {
    "question": "XSS, CSRF và token storage?",
    "options": [
      "Phòng XSS/CSRF nhiều lớp; HttpOnly không giải quyết tất cả",
      "HttpOnly khiến ứng dụng miễn nhiễm XSS và CSRF",
      "React escape text nên mọi HTML thô đều an toàn"
    ]
  },
  {
    "question": "CI xanh có đảm bảo deploy thành công?",
    "options": [
      "CI xanh chỉ chứng minh các kiểm tra đã cấu hình đạt",
      "CI xanh bảo đảm VPS và Nginx hoạt động đúng",
      "needs: check tự tạo rule chặn merge vào main"
    ]
  },
  {
    "question": "Vì sao cài thư viện local nhưng Docker không thấy?",
    "options": [
      "Dependency volume của container có thể khác node_modules local",
      "Cài local tự cập nhật mọi container đang chạy",
      "Build image luôn thay thế nội dung mọi volume cũ"
    ]
  },
  {
    "question": "API chậm và người dùng bấm đặt hàng nhiều lần?",
    "options": [
      "Disable nút giúp UX; backend cần idempotency chống trùng",
      "Chỉ disable nút đủ bảo đảm không có đơn trùng",
      "Timeout chứng minh server chưa tạo đơn"
    ]
  },
  {
    "question": "Bạn review một PR React theo thứ tự nào?",
    "options": [
      "Hiểu yêu cầu, kiểm tra hành vi/rủi ro rồi test và readability",
      "Ưu tiên đổi style cá nhân trước mọi bug nghiệp vụ",
      "PR build thành công thì không cần review logic"
    ]
  },
  {
    "question": "this và arrow function khác nhau thế nào?",
    "options": [
      "Hàm thường lấy this theo cách gọi; arrow lấy lexical this",
      "Arrow có this riêng tùy object gọi",
      "bind luôn thay đổi this của arrow"
    ]
  },
  {
    "question": "Map, Set và Array: chọn cấu trúc dữ liệu nào?",
    "options": [
      "Set/Map so sánh object theo tham chiếu; tạo instance mới khi cập nhật state",
      "Set tự gộp hai object khác nhau có cùng id",
      "Map tự serialize đầy đủ bằng JSON.stringify"
    ]
  },
  {
    "question": "Error Boundary bắt lỗi gì và không bắt lỗi gì?",
    "options": [
      "Boundary xử lý lỗi render trong cây con; async handler cần xử lý riêng",
      "Boundary bắt mọi Promise reject bất kỳ",
      "Boundary luôn bắt được lỗi của chính nó"
    ]
  },
  {
    "question": "StrictMode có làm API chạy hai lần ở production không?",
    "options": [
      "StrictMode bổ sung kiểm tra trong development",
      "StrictMode bắt effect chạy hai lần ở mọi production render",
      "Bỏ StrictMode là cách sửa cleanup thiếu"
    ]
  },
  {
    "question": "useTransition và useDeferredValue khác debounce thế nào?",
    "options": [
      "Transition ưu tiên render; deferred value không phải debounce thời gian cố định",
      "useDeferredValue tự giảm mọi HTTP request",
      "Transition biến mọi phép tính đồng bộ thành Web Worker"
    ]
  },
  {
    "question": "State nào nên đưa vào URL?",
    "options": [
      "Filter/sort/page cần chia sẻ hoặc Back/Forward phù hợp để lưu URL",
      "Mật khẩu nên lưu search params để giữ khi reload",
      "Mọi state tạm đều bắt buộc phải đưa vào URL"
    ]
  },
  {
    "question": "Protected route có bảo vệ API không?",
    "options": [
      "Protected route hỗ trợ UX; backend vẫn phải kiểm tra quyền",
      "Ẩn route khỏi menu là đã bảo vệ API",
      "Kiểm tra login ở React đủ bảo vệ mọi tài nguyên"
    ]
  },
  {
    "question": "Retry thế nào để không làm lỗi nghiêm trọng hơn?",
    "options": [
      "Retry có giới hạn theo loại lỗi; side effect cần chống trùng",
      "Mọi lỗi 400 nên retry vô hạn",
      "POST timeout luôn an toàn để tạo request mới"
    ]
  },
  {
    "question": "CORS là gì; frontend có tự sửa được không?",
    "options": [
      "Server cấu hình CORS; no-cors không cho đọc JSON bình thường",
      "Frontend thêm mode no-cors là đọc được mọi API",
      "curl thành công chứng minh trình duyệt không thể lỗi CORS"
    ]
  },
  {
    "question": "localStorage, sessionStorage và cookie khác nhau thế nào?",
    "options": [
      "Storage dùng JS; cookie có thể tự gửi theo phạm vi/chính sách",
      "localStorage tự gửi kèm mọi HTTP request",
      "sessionStorage được chia sẻ vĩnh viễn giữa mọi tab"
    ]
  },
  {
    "question": "Flexbox và Grid khác nhau thế nào?",
    "options": [
      "Flex thường theo một chiều; Grid điều khiển hàng và cột",
      "Grid không hỗ trợ responsive",
      "Flexbox luôn tốt hơn Grid cho mọi layout"
    ]
  },
  {
    "question": "Specificity và stacking context là gì?",
    "options": [
      "z-index bị giới hạn bởi stacking context",
      "z-index là thứ tự toàn cục bất kể cha",
      "Tăng z-index luôn sửa được dropdown bị che"
    ]
  },
  {
    "question": "Bạn điều tra một trang chậm theo quy trình nào?",
    "options": [
      "Tái hiện, đo bottleneck, đổi có giả thuyết rồi đo lại",
      "Thêm useMemo khắp nơi trước khi đo",
      "Đếm console.log là đủ kết luận trải nghiệm nhanh"
    ]
  },
  {
    "question": "Test nên query UI bằng gì và tại sao?",
    "options": [
      "Ưu tiên role và accessible name phù hợp",
      "Luôn query theo class CSS vì không bao giờ thay đổi",
      "findBy dùng để khẳng định phần tử không bao giờ xuất hiện"
    ]
  },
  {
    "question": "Type assertion có kiểm tra dữ liệu API không?",
    "options": [
      "Assertion chỉ tác động type checking, không validate runtime",
      "as Product tự kiểm tra từng field của JSON",
      "Generic fetchJson<T> chứng minh response đúng T"
    ]
  },
  {
    "question": "Hãy thiết kế giỏ hàng cho cửa hàng này.",
    "options": [
      "Lưu ID/số lượng; backend xác minh giá và tồn khi checkout",
      "Backend nên tin tổng tiền client gửi lên",
      "Persist cart tự giải quyết merge giỏ mọi thiết bị"
    ]
  },
  {
    "question": "Trình bày một bug khó hoặc quyết định kỹ thuật ra sao?",
    "options": [
      "Nêu bối cảnh, bằng chứng, cách sửa và test ngăn tái phát",
      "Nên bịa số liệu cải thiện nếu không có đo lường",
      "Chỉ liệt kê công nghệ là đủ giải thích tradeoff"
    ]
  },
  {
    "question": "LLM hoạt động thế nào và vì sao câu trả lời trôi chảy vẫn có thể sai?",
    "options": [
      "LLM sinh token theo ngữ cảnh; câu trôi chảy vẫn có thể sai",
      "LLM luôn tra database sự thật trước mỗi từ",
      "Câu trả lời càng tự tin càng chắc đã chạy code"
    ]
  },
  {
    "question": "Token và context window ảnh hưởng công việc lập trình ra sao?",
    "options": [
      "Context có giới hạn; chọn code và log liên quan",
      "Một token luôn bằng đúng một từ",
      "AI luôn nhớ chính xác mọi hội thoại cũ"
    ]
  },
  {
    "question": "Hallucination là gì; yêu cầu AI tự tin hơn có giải quyết được không?",
    "options": [
      "Hallucination cần kiểm chứng bằng nguồn và thực nghiệm",
      "Yêu cầu AI tự tin hơn sẽ loại bỏ hallucination",
      "Hai model đồng ý là bằng chứng tuyệt đối"
    ]
  },
  {
    "question": "Embedding, semantic search và tìm kiếm từ khóa khác gì?",
    "options": [
      "Semantic search tìm ý gần; keyword phù hợp mã chính xác",
      "Vector gần chứng minh nội dung đúng sự thật",
      "Embedding tự bảo đảm quyền truy cập dữ liệu"
    ]
  },
  {
    "question": "RAG khác fine-tuning thế nào?",
    "options": [
      "RAG truy xuất lúc hỏi; fine-tuning điều chỉnh tham số",
      "RAG tự huấn luyện lại model sau mỗi câu hỏi",
      "Fine-tuning bảo đảm kiến thức luôn mới"
    ]
  },
  {
    "question": "AI agent khác chatbot và workflow cố định thế nào?",
    "options": [
      "Agent có thể chọn tool và lặp; workflow có bước định trước",
      "Agent luôn tốt hơn workflow cố định",
      "Agent không cần giới hạn quyền hay số bước"
    ]
  },
  {
    "question": "Một prompt yêu cầu sửa code tốt nên có những gì?",
    "options": [
      "Nêu mục tiêu, context, phạm vi và tiêu chí kiểm tra",
      "Chỉ cần nói tối ưu toàn bộ app là đủ rõ",
      "Prompt rõ thì không cần review kết quả"
    ]
  },
  {
    "question": "Bạn dùng AI debug lỗi React theo quy trình nào?",
    "options": [
      "Tái hiện lỗi, kiểm tra giả thuyết rồi sửa nhỏ",
      "Liên tục xin code mới mà không tái hiện lỗi",
      "Bỏ test đang fail để AI dễ sửa hơn"
    ]
  },
  {
    "question": "Review code do AI sinh khác gì review code của đồng nghiệp?",
    "options": [
      "Review cùng tiêu chuẩn; kiểm chứng API, diff và test",
      "Code AI không cần review vì đã được sinh từ kiến thức lớn",
      "Comment dài chứng minh implementation đúng"
    ]
  },
  {
    "question": "Dùng AI viết test sao cho không chỉ kiểm tra lại chính code sai?",
    "options": [
      "Test theo nghiệp vụ và kiểm tra khả năng bắt lỗi",
      "Sửa expected theo output hiện tại để mọi test xanh",
      "Test AI sinh luôn độc lập với code AI sinh"
    ]
  },
  {
    "question": "Dùng AI refactor mà không đổi hành vi như thế nào?",
    "options": [
      "Giữ test hành vi, chia diff nhỏ và không trộn thay đổi ngoài phạm vi",
      "Refactor có nghĩa được tự đổi quy tắc nghiệp vụ",
      "Đổi thư viện và logic cùng lúc luôn dễ kiểm chứng hơn"
    ]
  },
  {
    "question": "Thông tin nào không nên đưa thẳng vào công cụ AI?",
    "options": [
      "Tuân chính sách, bỏ secret và dùng dữ liệu mẫu phù hợp",
      "Private key có thể gửi nếu nhờ AI giữ bí mật",
      "Xóa tin nhắn là đủ khắc phục token đã lộ"
    ]
  },
  {
    "question": "Làm sao học với AI mà không phụ thuộc vào copy-paste?",
    "options": [
      "Tự dự đoán, thực hành lại và giải thích biến thể",
      "Copy nhiều code là đủ chứng minh đã hiểu",
      "Không cần đọc code nếu app chạy được"
    ]
  },
  {
    "question": "Trả lời phỏng vấn \"Bạn dùng AI trong công việc thế nào?\" ra sao?",
    "options": [
      "Kể việc thật, phần tự kiểm chứng và giới hạn",
      "Nên bịa mức tăng năng suất để gây ấn tượng",
      "Chỉ cần kể tên model đã dùng"
    ]
  },
  {
    "question": "Tích hợp API AI vào React nên đặt API key ở đâu?",
    "options": [
      "Giữ key bí mật ở backend; kiểm tra auth và quota",
      "Đặt key vào VITE_AI_KEY sẽ giấu khỏi browser",
      "CORS thay thế được xác thực endpoint AI"
    ]
  },
  {
    "question": "Thiết kế giao diện streaming câu trả lời AI thế nào?",
    "options": [
      "Xử lý protocol/buffer và request ID, phân biệt trạng thái",
      "Mỗi network chunk luôn là JSON hoàn chỉnh",
      "Stream cũ luôn tự dừng khi chuyển hội thoại"
    ]
  },
  {
    "question": "Nút dừng tạo câu trả lời có bảo đảm không còn tính phí không?",
    "options": [
      "Client abort không tự bảo đảm provider ngừng xử lý/tính phí",
      "Abort phía browser chắc chắn hoàn tiền request",
      "Đóng tab chứng minh server chưa xử lý"
    ]
  },
  {
    "question": "Structured output có bảo đảm AI trả dữ liệu đúng nghiệp vụ không?",
    "options": [
      "Schema kiểm soát hình dạng; vẫn kiểm tra nghiệp vụ",
      "JSON hợp lệ chứng minh sản phẩm tồn tại",
      "Structured output cho phép bỏ kiểm tra quyền"
    ]
  },
  {
    "question": "Tool calling có nghĩa AI được chạy mọi lệnh không?",
    "options": [
      "Ứng dụng kiểm tra quyền và tham số trước khi chạy tool",
      "Model gọi tool là đã có quyền thực thi",
      "Có thể nối trực tiếp tham số model vào shell"
    ]
  },
  {
    "question": "RAG cho chatbot cửa hàng cần những bước nào?",
    "options": [
      "Truy xuất có quyền và nguồn; dữ liệu thời gian thực cần tra hệ thống",
      "Index tài liệu một lần là đủ giữ tồn kho chính xác mãi",
      "Nếu không có tài liệu nên tự bịa chính sách hợp lý"
    ]
  },
  {
    "question": "Prompt injection là gì trong một ứng dụng AI?",
    "options": [
      "Chỉ dẫn không tin cậy có thể nằm trong tài liệu hoặc tool output",
      "Chỉ người dùng trực tiếp mới có thể gây injection",
      "Một câu chống injection trong prompt là bảo vệ đầy đủ"
    ]
  },
  {
    "question": "Hiển thị Markdown hoặc HTML từ AI có rủi ro gì?",
    "options": [
      "Coi output không tin cậy; kiểm tra HTML và URL",
      "Markdown AI tạo luôn an toàn để render raw HTML",
      "Code AI trả về nên tự chạy ngay trong browser"
    ]
  },
  {
    "question": "Đánh giá tính năng AI khác unit test thông thường thế nào?",
    "options": [
      "Dùng bộ tình huống, rubric và kiểm tra khi đổi model/prompt",
      "Một ví dụ tốt chứng minh chất lượng mọi câu hỏi",
      "Chỉ cần đo độ trễ, không cần đo độ đúng"
    ]
  },
  {
    "question": "Giảm chi phí và độ trễ AI mà vẫn giữ chất lượng thế nào?",
    "options": [
      "Đo chất lượng/chi phí, giảm context thừa, cache đúng quyền",
      "Cache riêng tư có thể dùng chung chỉ theo câu hỏi",
      "Streaming luôn giảm tổng chi phí token"
    ]
  }
] as const
