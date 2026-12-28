# Kịch bản thuyết trình (Speaker Script)

**Chủ đề:** Từ Code Smell đến Design Pattern trong NestJS (Payment Gateway Case Study)  
**Người trình bày:** Vương An Khang  
**Người thực hiện:** Vương An Khang, Thái Ngọc Linh  
**Thời lượng dự kiến:** 45–50 phút (38 phút nội dung + 7–12 phút mở đầu & Q&A)

---

### Slide 01 — Bìa — Từ Code Smell đến Design Pattern (1 phút)
> Chào mọi người, mình là Vương An Khang. Hôm nay rất vui được đại diện nhóm chia sẻ với team một chủ đề nghe thì có vẻ kinh điển nhưng đi làm ngày nào cũng đụng: Design Pattern trong NestJS.
>
> Mình nói trước một chút về cách tiếp cận hôm nay: chúng ta sẽ không ngồi học thuộc 23 pattern từ sách, vì thật ra đọc xong rất nhanh quên mà bê máy móc vào code còn dễ bị over-engineer. Trước khi đi vào code, mình sẽ dành vài phút điểm nhanh Design Pattern là gì, có 3 nhóm chính nào và cách áp dụng thực tế ra sao. Sau đó mình áp thẳng vào một bài toán quen thuộc là tích hợp nhiều cổng thanh toán — soi code 'có mùi', rồi live-refactor từng bước một.
>
> Mọi người cứ thoải mái ngắt lời hỏi giữa chừng nếu có chỗ nào muốn thảo luận nhé. Giờ mình điểm nhanh lộ trình buổi hôm nay trước.

### Slide 02 — Lộ trình & Demo Repository (1 phút)
> Đây là lộ trình gồm 5 phần chính của buổi hôm nay (38 phút nội dung + 7–12 phút mở đầu & Q&A = 45–50 phút).
>
> Toàn bộ code minh họa nằm sẵn trên repo với 2 branch 01-before và 02-after, chạy NestJS 12, TypeScript và Vitest. Trong buổi nói mình sẽ chuyển trực tiếp giữa 2 branch trên IDE để mọi người đối chiếu.

### Slide 03 — Design Pattern là gì? 3 nhóm GoF (2 phút)
> Trước khi mở code, mình thống nhất nhanh một câu hỏi cơ bản: Design Pattern thực chất là gì?
>
> Nói ngắn gọn, nó là giải pháp mẫu có thể tái sử dụng cho những bài toán thiết kế lặp đi lặp lại. Nó KHÔNG phải thư viện để pnpm install, cũng không phải đoạn code copy-paste — mà là bản thiết kế tư duy, và quan trọng hơn là từ vựng chung để anh em review PR hay thảo luận kiến trúc hiểu nhau ngay. Ví dụ chỉ cần nói 'chỗ này tách Strategy với Adapter đi' là cả team hình dung được cấu trúc.
>
> Trong sách kinh điển Gang of Four có 23 pattern chia làm 3 nhóm lớn:
> - Creational (Khởi tạo): giúp tách logic tạo object và từ khóa new khỏi nơi sử dụng — ví dụ Factory, Singleton, Builder. Hôm nay mình dùng Factory kết hợp NestJS DI.
> - Structural (Cấu trúc): giải quyết chuyện lắp ghép các class hoặc hệ thống khác giao diện — ví dụ Adapter, Decorator, Facade. Hôm nay mình dùng Adapter để chuẩn hóa webhook.
> - Behavioral (Hành vi): đóng gói và thay đổi thuật toán/hành vi linh hoạt lúc chạy — ví dụ Strategy, Observer, Chain of Responsibility. Hôm nay mình dùng Strategy để tách mỗi cổng thành một class.
>
> Nhớ một ý nữa: nguyên lý thiết kế như SOLID luôn đi trước; Design Pattern chỉ là cách cụ thể hóa nguyên lý đó.

### Slide 04 — 4 bước áp dụng Design Pattern thực chiến (2 phút)
> Vậy khi đi làm, mình áp dụng Design Pattern thế nào để không bị over-engineer? Mình thường đi đúng 4 bước theo chiều từ vấn đề đến giải pháp:
>
> Một — Nhận diện vấn đề (Code Smell thật): thấy đau rõ ràng rồi mới nghĩ đến pattern, ví dụ switch/case phình to, sửa 1 chỗ hỏng nhiều chỗ, hoặc rất khó viết Unit Test.
> Hai — Gọi tên nguyên lý: hỏi xem đoạn code đang vi phạm SRP, OCP hay DIP để hiểu gốc rễ vì sao nó cứng.
> Ba — Chọn pattern vừa đủ: map đúng nỗi đau sang đúng pattern, tuyệt đối không cố nhét đủ 23 pattern.
> Bốn — Thích nghi với stack: trong TypeScript và NestJS, mình giữ ý đồ của pattern rồi tận dụng interface, Record<K, V> và DI Container thay vì chép nguyên si sơ đồ class kiểu Java.
>
> Ở bên dưới mình tóm nhanh hai thái độ đối lập: tránh học thuộc 23 pattern rồi đi tìm chỗ nhét hay tạo abstraction quá sớm; hãy bắt đầu từ code đơn giản và chỉ tách khi thấy dấu hiệu lặp hoặc khó mở rộng rõ ràng. Giờ mình áp dụng đúng 4 bước này vào bài toán Payment Gateway — bắt đầu từ Bước 1, soi đoạn code 01-before.

### Slide 05 — Tiến hóa bài toán qua các Sprint (2 phút)
> Công bằng mà nói, hồi Sprint 1 khi dự án chỉ có mỗi VNPay, viết thẳng trong 1 service hoàn toàn hợp lý — khoảng 35 dòng, chạy ngon, ship kịp deadline.
>
> Vấn đề bắt đầu lộ ra ở Sprint 4 khi khách đòi thêm ví MoMo (phải rẽ nhánh switch/case), rồi Sprint 8 mở rộng thêm Stripe (khởi tạo cứng new Stripe() ngay trong constructor). Lúc này PaymentService phình lên 148 dòng (~148 LOC). Ngày mai thêm ZaloPay nữa thì phải mổ xẻ lại chính file đang xử lý tiền thật.
>
> Slide tiếp theo mình xem khung code trọng tâm của branch 01-before.

### Slide 06 — Code 01-before: payment.service.ts (2 phút)
> Áp dụng đúng Bước 1 vừa rồi, đây là bộ khung rút gọn của PaymentService trên branch 01-before (nhắc mở full file src/payment/payment.service.ts 148 dòng trên IDE khi live demo).
>
> Mọi người để ý hai chỗ tô đỏ: thứ nhất là new Stripe() với getOrThrow('STRIPE_SECRET_KEY') nằm chết cứng trong constructor; thứ hai là hai khối switch (provider) dài ngoằng ở cả createPayment lẫn handleWebhook, trộn lẫn chuyện kiểm tra đơn hàng với chi tiết kỹ thuật của từng cổng. Khoan áp dụng vội mấy pattern vừa kể, mình thử khám bệnh xem đoạn code này đang có vấn đề gì trước đã.

### Slide 07 — 3 Code Smell, 3 nguyên lý SOLID vỡ (3 phút)
> Nhìn kỹ lại đoạn code vừa rồi thì nó đang dính trọn 3 cái mùi kinh điển, tương ứng với 3 chữ cái trong SOLID:
>
> Thứ nhất là SRP — Single Responsibility. File này có quá nhiều lý do để phải mở ra sửa: VNPay đổi cách ký hash cũng sửa nó, Stripe nâng SDK cũng sửa nó, nghiệp vụ đối soát đơn hàng đổi cũng sửa nó.
>
> Thứ hai là OCP — Open/Closed. Cứ thêm một đối tác mới là mình lại phải mổ xẻ các nhánh switch/case đang chạy ổn trên production, kéo theo rủi ro regression test lại toàn bộ.
>
> Và đau nhất khi làm thực tế là chữ D — Dependency Inversion. Nghiệp vụ cốt lõi của mình lại phải hiểu quá sâu về vnp_ResponseCode === '00' hay quy ước nhân 100 của VNPay. Muốn viết một cái Unit Test đơn giản kiểm tra lệch tiền thôi mà cũng phải đi mock cả Stripe SDK lẫn biến môi trường.
>
> Mọi người thử nghĩ xem, nếu ngày mai PM giao thêm ZaloPay vào file này, chỗ nào làm mọi người run tay nhất? [Dừng ~15 giây nghe tương tác] ... Đúng rồi, sửa chung một file đang chạy tiền thật rất dễ dính bug chéo.

### Slide 08 — Kiến trúc mới: 3 mảnh ghép vừa đủ (2 phút)
> Trước khi mở code chi tiết, mình nhìn qua bức tranh tổng thể sau refactor một chút nhé.
>
> Mình chỉ dùng đúng 3 mảnh ghép, mỗi cái giải quyết một nỗi đau vừa kể chứ không ghép thừa:
> - Đầu tiên là Strategy để tách mỗi cổng thanh toán ra thành một class độc lập (VnpayGateway, MomoGateway, StripeGateway), dẹp sạch switch/case.
> - Thứ hai là Adapter để chặn toàn bộ dữ liệu dị biệt của VNPay, MoMo, Stripe ở vòng ngoài và dịch về đúng một chuẩn của hệ thống mình.
> - Cuối cùng là Factory kết hợp với Dependency Injection của NestJS để chọn đúng cổng lúc chạy mà không phải gọi new Gateway thủ công.
>
> Mọi người chú ý chiều mũi tên: PaymentService chỉ nói chuyện với interface PaymentGatewayStrategy thông qua PaymentGatewayFactory, hoàn toàn không biết bên dưới đang dùng cổng nào. Giờ mình bóc từng lớp một.

### Slide 09 — Bước 1: Đóng gói vào Strategy Contract (3 phút)
> Bước đầu tiên là dựng lên một bản hợp đồng chung — PaymentGatewayStrategy.
>
> Mọi người nhớ câu kinh điển trong Head First Design Patterns: 'Encapsulate what varies' — cái gì hay thay đổi thì đóng gói nó lại. Trong bài toán này, quy trình check đơn hàng và cập nhật trạng thái khá ổn định, còn cách tích hợp từng cổng thanh toán thì thay đổi liên tục.
>
> Có một chi tiết nhỏ nhưng rất hữu dụng ở dòng readonly provider: mình để mỗi Gateway tự khai báo nó phục vụ cổng nào, lát nữa sang bước Factory mọi người sẽ thấy nhờ dòng này mà mình xóa luôn được cả switch/case trong Factory.
>
> Lưu ý TypeScript: trên slide và repo dùng Record<string, unknown> thay cho Record<string, any> để an toàn kiểu hơn; khi áp dụng thực tế nên validate sâu hơn bằng Zod hoặc type guard (nhắc mở full file payment-gateway.interface.ts trên IDE).

### Slide 10 — Bước 2: Chuẩn hóa dữ liệu 3 đối tác (2.5 phút)
> Chỗ này mình muốn dừng lại kỹ hơn một chút vì đi làm mọi người rất hay nhầm giữa Strategy và Adapter.
>
> Nhìn bảng là thấy ngay độ 'mỗi ông một phách' của đối tác: VNPay báo thành công bằng chuỗi '00' và bắt nhân số tiền lên 100; MoMo lại dùng số 0; còn Stripe thì nhét thông tin sâu bên trong event.data.object và báo checkout.session.completed. Lưu ý với Stripe amount_total: VND là tiền tệ zero-decimal nên giữ nguyên, còn nếu thu USD hoặc EUR thì phải chia 100.
>
> Cách nhớ dễ nhất để phân biệt hai pattern này: Strategy trả lời câu hỏi 'chọn hành vi nào để chạy', còn Adapter trả lời 'dịch giao diện lệch pha về ngôn ngữ của mình'.

### Slide 11 — Bước 2: VnpayGateway.parseWebhook (2.5 phút)
> Trong NestJS thực tế, mình gộp luôn hai vai Strategy và Adapter vào chung một class Gateway như VnpayGateway — vừa đủ sạch mà không phải đẻ thêm một tầng class bọc dư thừa.
>
> Lưu ý thực tế khi lên production: bản demo trên IDE giản lược bước verify chữ ký webhook để tập trung vào Pattern; ngoài đời thật bước 1 kiểm tra HMAC-SHA512 (VNPay/MoMo) hoặc stripe-signature từ rawBody và headers phải nằm ngay đầu hàm parseWebhook hoặc tách thành Webhook Guard trước khi tin vào payload. Tham số raw dùng Record<string, unknown>; production nên kết hợp DTO/Zod.
>
> (Nhắc diễn giả mở full file vnpay.gateway.ts, momo.gateway.ts, stripe.gateway.ts trên IDE nếu khán phòng muốn xem hàm createPayment.)

### Slide 12 — Bước 3: PaymentGatewayFactory (O(1) Map) (3 phút)
> Nhiều bạn khi mới viết Factory hay rơi vào cái bẫy là chuyển switch/case từ Service sang Factory rồi gọi new VnpayGateway(this.config) ở trong đó. Làm vậy thì Factory lại phải nhận hộ hàng tá dependency như ConfigService, HttpService, Logger, mà thêm cổng mới vẫn phải sửa Factory.
>
> Ở đây PaymentGatewayFactory chỉ nhận mảng Gateway đã được NestJS DI khởi tạo sẵn qua token PAYMENT_GATEWAYS, đưa vào Map để tra cứu O(1), đồng thời check trùng provider ngay lúc boot app để fail-fast nếu lỡ khai báo nhầm.
>
> (Mở full file src/payment/payment-gateway.factory.ts trên IDE khi demo.)

### Slide 13 — Bước 3: PaymentModule & NestJS DI (3 phút)
> Đây là phần thể hiện rõ nhất giá trị của NestJS Dependency Injection, thay vì chỉ dùng @Injectable() mặc định.
>
> Mình đăng ký một Custom Provider với Symbol('PAYMENT_GATEWAYS') ngay trong PaymentModule. NestJS sẽ tự khởi tạo từng Gateway với đầy đủ dependency riêng của nó, gom thành một mảng rồi đẩy vào PaymentGatewayFactory — sạch bóng switch/case lẫn new Gateway thủ công.
>
> (Nhắc mở full file src/payment/payment.module.ts khi demo — file thật còn controllers: [PaymentController], OrderRepository và exports: [PaymentService].)

### Slide 14 — PaymentService giảm ~60% LOC, 0 switch-case (2 phút)
> Đặt hai bản cạnh nhau mọi người sẽ thấy sự khác biệt rất rõ: PaymentService giảm từ 148 dòng xuống còn 59 dòng (~60%), sạch bóng switch/case.
>
> Bây giờ thử đọc hàm handleWebhook bên phải giống như đọc một đoạn mô tả nghiệp vụ:
> Một — lấy đúng gateway và chuẩn hóa webhook.
> Hai — giao dịch không thành công thì dừng.
> Ba — tìm đơn hàng: không thấy thì báo NotFound, đã PAID rồi thì bỏ qua để đảm bảo Idempotency khi đối tác retry webhook, cuối cùng đối soát số tiền khớp thì mới đánh dấu đã thanh toán.
>
> Lưu ý Idempotency khi lên production: check `order.status === 'PAID'` ở tầng ứng dụng chưa đủ chống race condition khi 2 webhook đến cùng lúc — cần atomic DB update (UPDATE ... WHERE status = 'PENDING') hoặc unique constraint trên transactionId.
>
> (Slide dùng khung rút gọn để nhìn rõ từ cuối phòng; xem đầy đủ src/payment/payment.service.ts trên IDE — branch 02-after.)

### Slide 15 — Demo 1: Thêm ZaloPay — 0 dòng sửa lõi (2.5 phút)
> Nói lý thuyết xong rồi, giờ mình chuyển sang VS Code chạy trực tiếp trên repo cho mọi người thấy nhé.
>
> [Thao tác Demo 1] Mình đang ở branch 02-after. Giả sử PM vừa yêu cầu thêm ZaloPay. Mình làm đúng 3 bước nhỏ: thêm enum ZALOPAY vào PaymentProvider, copy file demo-snippets/zalopay.gateway.ts vào src/payment/gateways/, và đăng ký ZaloPayGateway trong payment.module.ts. Mọi người chạy git add -N . && git diff --stat (để git hiện cả file mới copy) — PaymentService và PaymentGatewayFactory giữ nguyên 0 dòng thay đổi. Nếu ai thắc mắc sao vẫn sửa module và enum thì đây là điểm khai báo cấu hình (Composition Root), còn phần nghiệp vụ lõi và cơ chế điều phối hoàn toàn đóng với sự sửa đổi — đúng tinh thần Open/Closed thực tế.

### Slide 16 — Demo 2: Unit Test cô lập với Vitest (<5ms) (2.5 phút)
> [Thao tác Demo 2] Tiếp theo mình chạy pnpm test. Nhờ đã đảo chiều phụ thuộc, mình chỉ cần nhét một fakeGateway vào PaymentGatewayFactory là test được ngay các case gian lận số tiền, thiếu đơn hàng hay webhook retry — không cần file .env, không gọi mạng, không mock Stripe SDK, chạy xong trong vài mili-giây.
>
> (Mở full file src/payment/payment.service.spec.ts trên IDE để xem cả 5 test case.)

### Slide 17 — TypeScript/NestJS khác Java cổ điển ra sao? (2 phút)
> Một lưu ý nhỏ cho anh em nào đọc sách Head First Design Patterns hay Refactoring.guru: đa số ví dụ kinh điển được viết cho Java từ nhiều năm trước, nên khi mang sang TypeScript và NestJS mình cần giữ cái 'ý đồ', đừng chép nguyên si sơ đồ class.
>
> Ví dụ dễ thấy nhất: nếu bạn chỉ có 3 kiểu format ngày tháng hoặc tính giảm giá ngắn 2–3 dòng, đừng đẻ ra 3 class + 1 Factory + 1 Interface. Trong TypeScript, chỉ cần một object Record<Type, Function> đã là Strategy Pattern rồi, gọn hơn rất nhiều.

### Slide 18 — Khi nào KHÔNG nên dùng Design Pattern? (2 phút)
> Trước khi kết thúc, mình muốn dành một slide để nói thật về mặt trái — vì không có giải pháp kiến trúc nào miễn phí cả.
>
> Sau khi refactor, nếu so cả thư mục src/payment (không tính test) thì tăng gần 3× (từ 3 lên 8 file code), trong đó riêng 1 file PaymentService tách thành 6 file logic (chưa kể 3 file test). Với bạn mới vào dự án, bấm Cmd+Click vào gateway.createPayment() nó sẽ nhảy tới file interface thay vì nhảy thẳng vào đoạn code đang chạy.
>
> Vậy nên quy tắc thực dụng mình hay áp dụng là 'Rule of Three': lần 1 cứ viết thẳng, lần 2 tạm chấp nhận, đến lần thứ 3 lặp lại (≥ 3 biến thể thực sự, như khi thêm Stripe ở Sprint 8) mới refactor tách pattern. Nếu sản phẩm chỉ gắn chết với đúng một cổng thanh toán và không có kế hoạch mở rộng, hãy cứ viết đơn giản nhất có thể. Nhớ một câu thôi: code dễ đọc, dễ sửa và dễ xóa luôn đáng giá hơn code cố nhét nhiều pattern.

### Slide 19 — Kết thúc & Q&A (5–10 phút)
> Đó là toàn bộ hành trình từ một hàm switch/case rối rắm sang một thiết kế gọn gàng, dễ mở rộng và dễ viết test hơn trong NestJS.
>
> Cảm ơn mọi người đã dành thời gian lắng nghe và tương tác cùng mình hôm nay. Toàn bộ source code gồm 2 branch 01-before, 02-after cùng bộ slide mình sẽ gửi lại ngay trên kênh chung của team để mọi người kéo về chạy thử.
>
> Giờ đến phần Q&A — mọi người cứ đặt câu hỏi thoải mái nhé, hoặc nếu trong dự án mình đang làm có đoạn code nào đang 'có mùi' tương tự thì lôi ra bàn cùng nhau luôn!
