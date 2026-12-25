# Kịch bản thuyết trình (Speaker Script)

**Chủ đề:** Từ Code Smell đến Design Pattern trong NestJS (Payment Gateway Case Study)  
**Người trình bày:** Vương An Khang  
**Người thực hiện:** Vương An Khang, Thái Ngọc Linh  
**Thời lượng dự kiến:** 45–50 phút (~40 phút chia sẻ + 5–10 phút Q&A)

---

### Slide 01 — Mở đầu & Giới thiệu (2 phút)
> Chào mọi người, mình là Vương An Khang. Hôm nay rất vui được đại diện nhóm chia sẻ với team một chủ đề nghe thì có vẻ kinh điển nhưng đi làm ngày nào cũng đụng: Design Pattern trong NestJS.
>
> Mình nói trước một chút về cách tiếp cận hôm nay: chúng ta sẽ không ngồi học thuộc 23 pattern từ sách, vì thật ra đọc xong rất nhanh quên mà bê máy móc vào code còn dễ bị over-engineer. Trước khi đi vào code, mình sẽ dành vài phút điểm nhanh Design Pattern là gì, có 3 nhóm chính nào và cách áp dụng thực tế ra sao. Sau đó mình áp thẳng vào một bài toán quen thuộc là tích hợp nhiều cổng thanh toán — soi code "có mùi", rồi live-refactor từng bước một.
>
> Mọi người cứ thoải mái ngắt lời hỏi giữa chừng nếu có chỗ nào muốn thảo luận nhé. Giờ mình đi vào phần tổng quan trước.

### Slide 02 — Design Pattern là gì? 3 nhóm kinh điển (GoF) (2 phút)
> Trước khi mở code, mình thống nhất nhanh một câu hỏi cơ bản: Design Pattern thực chất là gì?
>
> Nói ngắn gọn, nó là giải pháp mẫu có thể tái sử dụng cho những bài toán thiết kế lặp đi lặp lại. Nó **không phải** thư viện để `pnpm install`, cũng không phải đoạn code copy-paste — mà là bản thiết kế tư duy, và quan trọng hơn là **từ vựng chung** để anh em review PR hay thảo luận kiến trúc hiểu nhau ngay. Ví dụ chỉ cần nói "chỗ này tách Strategy với Adapter đi" là cả team hình dung được cấu trúc.
>
> Trong sách kinh điển *Gang of Four* có 23 pattern chia làm 3 nhóm lớn:
> - **Creational (Khởi tạo):** giúp tách logic tạo object và từ khóa `new` khỏi nơi sử dụng — ví dụ Factory, Singleton, Builder. Hôm nay mình dùng **Factory kết hợp NestJS DI**.
> - **Structural (Cấu trúc):** giải quyết chuyện lắp ghép các class hoặc hệ thống khác giao diện — ví dụ Adapter, Decorator, Facade. Hôm nay mình dùng **Adapter** để chuẩn hóa webhook.
> - **Behavioral (Hành vi):** đóng gói và thay đổi thuật toán/hành vi linh hoạt lúc chạy — ví dụ Strategy, Observer, Chain of Responsibility. Hôm nay mình dùng **Strategy** để tách mỗi cổng thành một class.
>
> Nhớ một ý nữa: nguyên lý thiết kế như SOLID luôn đi trước; Design Pattern chỉ là cách cụ thể hóa nguyên lý đó.

### Slide 03 — Cách áp dụng Design Pattern thực chiến (2 phút)
> Vậy khi đi làm, mình áp dụng Design Pattern thế nào để không bị over-engineer? Mình thường đi đúng 4 bước theo chiều từ vấn đề đến giải pháp:
>
> 1. **Nhận diện vấn đề (Code Smell thật):** thấy đau rõ ràng rồi mới nghĩ đến pattern, ví dụ `switch/case` phình to, sửa 1 chỗ hỏng nhiều chỗ, hoặc rất khó viết Unit Test.
> 2. **Gọi tên nguyên lý:** hỏi xem đoạn code đang vi phạm SRP, OCP hay DIP để hiểu gốc rễ vì sao nó cứng.
> 3. **Chọn pattern vừa đủ:** map đúng nỗi đau sang đúng pattern, tuyệt đối không cố nhét đủ 23 pattern.
> 4. **Thích nghi với stack:** trong TypeScript và NestJS, mình giữ ý đồ của pattern rồi tận dụng `interface`, `Record<K, V>` và DI Container thay vì chép nguyên si sơ đồ class kiểu Java.
>
> Ở bên dưới mình tóm nhanh hai thái độ đối lập: tránh học thuộc 23 pattern rồi đi tìm chỗ nhét hay tạo abstraction quá sớm; hãy bắt đầu từ code đơn giản và chỉ tách khi thấy dấu hiệu lặp hoặc khó mở rộng rõ ràng. Giờ mình áp dụng đúng 4 bước này vào bài toán Payment Gateway — bắt đầu từ Bước 1, soi đoạn code `01-before`.

### Slide 04 — Bài toán thực tế: Code Before (3 phút)
> *(Có thể mở song song `git checkout 01-before` → `src/payment/payment.service.ts`)*
>
> Áp dụng đúng Bước 1 vừa rồi, mọi người nhìn thử đoạn code này nhé. Mình cá là ai làm backend rồi cũng từng gặp, thậm chí từng tự tay viết kiểu này.
>
> Công bằng mà nói, hồi Sprint 1 khi dự án chỉ có mỗi VNPay, viết như vậy hoàn toàn hợp lý — khoảng 35 dòng, chạy ngon, ship kịp deadline. Nhưng vấn đề bắt đầu lộ ra ở Sprint 4 khi khách đòi thêm ví MoMo, rồi Sprint 8 mở rộng thêm Stripe.
>
> Lúc này `PaymentService` phình lên gần 145 dòng. Mọi người để ý hai chỗ: thứ nhất là `new Stripe()` với `getOrThrow('STRIPE_SECRET_KEY')` nằm chết cứng trong constructor; thứ hai là hai khối `switch (provider)` dài ngoằng ở cả `createPayment` lẫn `handleWebhook`, trộn lẫn chuyện kiểm tra đơn hàng với chi tiết kỹ thuật của từng cổng. Khoan áp dụng vội mấy pattern vừa kể, mình thử khám bệnh xem đoạn code này đang có vấn đề gì trước đã.

### Slide 05 — Khám bệnh: 3 Code Smell, 3 nguyên lý SOLID vỡ (4 phút)
> Nhìn kỹ lại đoạn code vừa rồi thì nó đang dính trọn 3 cái mùi kinh điển, tương ứng với 3 chữ cái trong SOLID:
>
> Thứ nhất là **SRP** — Single Responsibility. File này có quá nhiều lý do để phải mở ra sửa: VNPay đổi cách ký hash cũng sửa nó, Stripe nâng SDK cũng sửa nó, nghiệp vụ đối soát đơn hàng đổi cũng sửa nó.
>
> Thứ hai là **OCP** — Open/Closed. Cứ thêm một đối tác mới là mình lại phải mổ xẻ các nhánh `switch/case` đang chạy ổn trên production, kéo theo rủi ro regression test lại toàn bộ.
>
> Và đau nhất khi làm thực tế là chữ **D** — Dependency Inversion. Nghiệp vụ cốt lõi của mình lại phải hiểu quá sâu về `vnp_ResponseCode === '00'` hay quy ước nhân 100 của VNPay. Muốn viết một cái Unit Test đơn giản kiểm tra lệch tiền thôi mà cũng phải đi mock cả Stripe SDK lẫn biến môi trường.
>
> Mọi người thử nghĩ xem, nếu ngày mai PM giao thêm ZaloPay vào file này, chỗ nào làm mọi người run tay nhất? *(Dừng ~15 giây nghe tương tác)* ... Đúng rồi, sửa chung một file đang chạy tiền thật rất dễ dính bug chéo.

### Slide 06 — Bản đồ Refactor: 3 mảnh ghép vừa đủ (3 phút)
> Trước khi mở code chi tiết, mình nhìn qua bức tranh tổng thể sau refactor một chút nhé.
>
> Mình chỉ dùng đúng 3 mảnh ghép, mỗi cái giải quyết một nỗi đau vừa kể chứ không ghép thừa:
> - Đầu tiên là **Strategy** để tách mỗi cổng thanh toán ra thành một class độc lập, dẹp sạch `switch/case`.
> - Thứ hai là **Adapter** để chặn toàn bộ dữ liệu dị biệt của VNPay, MoMo, Stripe ở vòng ngoài và dịch về đúng một chuẩn của hệ thống mình.
> - Cuối cùng là **Factory** kết hợp với **Dependency Injection của NestJS** để chọn đúng cổng lúc chạy mà không phải gọi `new` thủ công.
>
> Mọi người chú ý chiều mũi tên: `PaymentService` chỉ nói chuyện với interface `PaymentGatewayStrategy` thông qua `PaymentGatewayFactory`, hoàn toàn không biết bên dưới đang dùng cổng nào. Giờ mình bóc từng lớp một.

### Slide 07 — Bước 1: Strategy Pattern (4 phút)
> Bước đầu tiên là dựng lên một bản hợp đồng chung — `PaymentGatewayStrategy`.
>
> Mọi người nhớ câu kinh điển trong *Head First Design Patterns*: *"Encapsulate what varies"* — cái gì hay thay đổi thì đóng gói nó lại. Trong bài toán này, quy trình check đơn hàng và cập nhật trạng thái khá ổn định, còn cách tích hợp từng cổng thanh toán thì thay đổi liên tục.
>
> Có một chi tiết nhỏ nhưng rất hữu dụng ở dòng `readonly provider`: mình để mỗi Gateway tự khai báo nó phục vụ cổng nào, lát nữa sang bước Factory mọi người sẽ thấy nhờ dòng này mà mình xóa luôn được cả `switch/case` trong Factory.

### Slide 08 — Bước 2: Adapter Pattern (4 phút)
> Chỗ này mình muốn dừng lại kỹ hơn một chút vì đi làm mọi người rất hay nhầm giữa Strategy và Adapter.
>
> Nhìn bảng bên trái là thấy ngay độ "mỗi ông một phách" của đối tác: VNPay báo thành công bằng chuỗi `'00'` và bắt nhân số tiền lên 100; MoMo lại dùng số `0`; còn Stripe thì nhét thông tin sâu bên trong `event.data.object`. Nếu cứ để `PaymentService` đọc thẳng các trường này thì nghiệp vụ của mình bị phụ thuộc chặt vào đối tác.
>
> Cách nhớ dễ nhất để phân biệt hai pattern này: **Strategy** trả lời câu hỏi *"chọn hành vi nào để chạy"*, còn **Adapter** trả lời *"dịch giao diện lệch pha về ngôn ngữ của mình"*. Trong NestJS thực tế, mình gộp luôn hai vai này vào chung một class Gateway như `VnpayGateway` bên phải — vừa đủ sạch mà không phải đẻ thêm một tầng class bọc dư thừa.
>
> Lưu ý thực tế khi lên production: bản demo này giản lược bước verify chữ ký webhook để tập trung vào Pattern; ngoài đời thật bước kiểm tra HMAC (VNPay/MoMo) hoặc `stripe-signature` từ `rawBody` và `headers` sẽ nằm ngay đầu hàm `parseWebhook` hoặc tách thành Webhook Guard trước khi tin vào payload.

### Slide 09 — Bước 3: Factory + NestJS DI (5 phút)
> Đây là phần thể hiện rõ nhất giá trị của NestJS Dependency Injection, thay vì chỉ dùng `@Injectable()` mặc định.
>
> Nhiều bạn khi mới viết Factory hay rơi vào cái bẫy là chuyển `switch/case` từ Service sang Factory rồi gọi `new VnpayGateway(this.config)` ở trong đó. Làm vậy thì Factory lại phải nhận hộ hàng tá dependency như `ConfigService`, `HttpService`, `Logger`, mà thêm cổng mới vẫn phải sửa Factory.
>
> Ở đây mình đăng ký một Custom Provider với `Symbol('PAYMENT_GATEWAYS')` ngay trong `PaymentModule`. NestJS sẽ tự khởi tạo từng Gateway với đầy đủ dependency riêng của nó, gom thành một mảng rồi đẩy vào `PaymentGatewayFactory`. Factory đưa vào `Map` để tra cứu `O(1)`, đồng thời check trùng provider ngay lúc boot app để fail-fast nếu lỡ khai báo nhầm — sạch bóng `switch/case` lẫn `new` Gateway thủ công.

### Slide 10 — So sánh trực diện Before vs. After (2 phút)
> Đặt hai bản cạnh nhau mọi người sẽ thấy sự khác biệt rất rõ.
>
> Bây giờ thử đọc hàm `handleWebhook` bên phải giống như đọc một đoạn mô tả nghiệp vụ:
> 1. Lấy đúng gateway và chuẩn hóa webhook.
> 2. Giao dịch không thành công thì dừng.
> 3. Tìm đơn hàng: không thấy thì báo `NotFound`, đã `PAID` rồi thì bỏ qua để đảm bảo Idempotency khi đối tác retry webhook, cuối cùng đối soát số tiền khớp thì mới đánh dấu đã thanh toán.
>
> Không còn bóng dáng của VNPay, MoMo hay Stripe nữa. Quan trọng hơn là logic chống gian lận số tiền và chống trùng webhook giờ chỉ nằm duy nhất một chỗ, áp dụng đồng nhất cho mọi cổng hiện tại lẫn tương lai.

### Slide 11 — Live Demo: Mở rộng OCP & Unit Test (5 phút)
> Nói lý thuyết xong rồi, giờ mình chuyển sang VS Code chạy trực tiếp trên repo cho mọi người thấy nhé.
>
> **[Thao tác Demo 1]** Mình đang ở branch `02-after`. Giả sử PM vừa yêu cầu thêm ZaloPay. Mình làm đúng 3 bước nhỏ: thêm enum `ZALOPAY` vào `PaymentProvider`, copy file `demo-snippets/zalopay.gateway.ts` vào `src/payment/gateways/`, và đăng ký `ZaloPayGateway` trong `payment.module.ts`. Mọi người chạy `git add -N . && git diff --stat` (để git hiện cả file mới copy) — `PaymentService` và `PaymentGatewayFactory` giữ nguyên 0 dòng thay đổi. Nếu ai thắc mắc sao vẫn sửa module và enum thì đây là điểm khai báo cấu hình (Composition Root), còn phần nghiệp vụ lõi và cơ chế điều phối hoàn toàn đóng với sự sửa đổi — đúng tinh thần Open/Closed thực tế.
>
> **[Thao tác Demo 2]** Tiếp theo mình chạy `pnpm test`. Nhờ đã đảo chiều phụ thuộc, mình chỉ cần nhét một `fakeGateway` vào `PaymentGatewayFactory` là test được ngay các case gian lận số tiền, thiếu đơn hàng hay webhook retry — không cần file `.env`, không gọi mạng, không mock Stripe SDK, chạy xong trong vài mili-giây.

### Slide 12 — TypeScript / NestJS vs. Sách Head First (Java) (2 phút)
> Một lưu ý nhỏ cho anh em nào đọc sách *Head First Design Patterns* hay *Refactoring.guru*: đa số ví dụ kinh điển được viết cho Java từ nhiều năm trước, nên khi mang sang TypeScript và NestJS mình cần giữ cái "ý đồ", đừng chép nguyên si sơ đồ class.
>
> Ví dụ dễ thấy nhất: nếu bạn chỉ có 3 kiểu format ngày tháng hoặc tính giảm giá ngắn 2–3 dòng, đừng đẻ ra 3 class + 1 Factory + 1 Interface. Trong TypeScript, chỉ cần một object `Record<Type, Function>` đã là Strategy Pattern rồi, gọn hơn rất nhiều.

### Slide 13 — Trade-offs: Khi nào KHÔNG nên dùng? (2 phút)
> Trước khi kết thúc, mình muốn dành một slide để nói thật về mặt trái — vì không có giải pháp kiến trúc nào miễn phí cả.
>
> Sau khi refactor, riêng phần logic thanh toán từ 1 file `PaymentService` đã tách thành 6 file (chưa kể 3 file test; tính cả module/controller thì cả thư mục `src/payment` tăng từ 3 lên 8 file code). Với bạn mới vào dự án, bấm `Cmd+Click` vào `gateway.createPayment()` nó sẽ nhảy tới file interface thay vì nhảy thẳng vào đoạn code đang chạy.
>
> Vậy nên quy tắc thực dụng mình hay áp dụng là **Rule of Three**: lần 1 cứ viết thẳng, lần 2 tạm chấp nhận, đến lần thứ 3 lặp lại (≥ 3 biến thể thực sự, như khi thêm Stripe ở Sprint 8) mới refactor tách pattern. Nếu sản phẩm chỉ gắn chết với đúng một cổng thanh toán và không có kế hoạch mở rộng, hãy cứ viết đơn giản nhất có thể. Chỉ rút Design Pattern ra dùng khi nỗi đau thực sự xuất hiện. Nhớ một câu thôi: code dễ đọc, dễ sửa và dễ xóa luôn đáng giá hơn code cố nhét nhiều pattern.

### Slide 14 — Cảm ơn & Q&A (5–10 phút)
> Đó là toàn bộ hành trình từ một hàm `switch/case` rối rắm sang một thiết kế gọn gàng, dễ mở rộng và dễ viết test hơn trong NestJS.
>
> Cảm ơn mọi người đã dành thời gian lắng nghe và tương tác cùng mình hôm nay. Toàn bộ source code gồm 2 branch `01-before`, `02-after` cùng bộ slide mình sẽ gửi lại ngay trên kênh chung của team để mọi người kéo về chạy thử.
>
> Giờ đến phần Q&A — mọi người cứ đặt câu hỏi thoải mái nhé, hoặc nếu trong dự án mình đang làm có đoạn code nào đang "có mùi" tương tự thì lôi ra bàn cùng nhau luôn!
