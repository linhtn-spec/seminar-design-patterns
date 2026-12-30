# Kịch bản thuyết trình (Speaker Script)

**Chủ đề:** Từ Code Smell đến Design Pattern trong NestJS (Payment Gateway Case Study)  
**Người trình bày:** Thái Linh  
**Người thực hiện:** Thái Linh, Khang  
**Thời lượng dự kiến:** 45–50 phút (38 phút nội dung + 7–12 phút mở đầu & Q&A)

---

### Slide 01 — Bìa — Từ Code Smell đến Design Pattern (1 phút)
> [Tương tác · 5 giây] Cho em hỏi nhanh: ở đây có anh chị hay bạn nào từng sửa code tích hợp một cổng thanh toán, xong lỡ tay làm hỏng luồng của cổng khác chưa ạ? Giơ tay giúp em nhé!
>
> [Dừng 2 giây] Rồi, thấy khá nhiều cánh tay quen thuộc. Em là Thái Linh — hôm nay cùng Khang chia sẻ buổi seminar "Từ Code Smell đến Design Pattern" trong NestJS.
>
> Mục tiêu hôm nay rất thực dụng: không ngồi học thuộc 23 pattern từ sách. Em và mọi người sẽ đi thẳng từ một service có mùi, khám bệnh, refactor từng bước và kiểm chứng bằng live demo.
>
> Mọi người cứ thoải mái ngắt lời hỏi giữa chừng nếu có chỗ nào muốn đào sâu nhé ạ.

### Slide 02 — Lộ trình & Demo Repository (1 phút)
> Lộ trình gồm 5 phần chính: 38 phút nội dung, cộng 7–12 phút mở đầu và Q&A — tổng khoảng 45–50 phút.
>
> Toàn bộ code demo nằm sẵn trên repo với 2 branch 01-before và 02-after, chạy NestJS 12, TypeScript và Vitest.
>
> [IDE] Chuẩn bị sẵn VS Code mở 2 branch 01-before và 02-after để chuyển nhanh ở phần sau.

### Slide 03 — Design Pattern là gì? 3 nhóm GoF (2 phút)
> Trước khi mở code, em xin thống nhất nhanh: Design Pattern thực chất là gì?
>
> Nó là giải pháp mẫu tái sử dụng cho những bài toán thiết kế lặp đi lặp lại. Không phải thư viện để cài bằng pnpm. Cũng không phải đoạn code copy-paste.
>
> Giá trị lớn nhất của nó là từ vựng chung cho cả team. Khi review PR, chỉ cần nói "chỗ này tách Strategy với Adapter đi" là ai cũng hình dung ra ngay.
>
> [Chỉ lần lượt 3 cột C / S / B]
> Sách Gang of Four có 23 pattern, chia 3 nhóm:
> - Creational (Khởi tạo): tách logic tạo object khỏi nơi dùng — hôm nay em dùng Factory + NestJS DI.
> - Structural (Cấu trúc): lắp ghép class khác giao diện — hôm nay em dùng Adapter chuẩn hóa webhook.
> - Behavioral (Hành vi): đóng gói và đổi hành vi lúc chạy — hôm nay em dùng Strategy cho từng cổng.
>
> Nhớ một câu chốt: nguyên lý SOLID luôn đi trước. Pattern chỉ là cách cụ thể hóa nguyên lý đó.

### Slide 04 — 4 bước áp dụng Design Pattern thực chiến (2 phút)
> Vậy đi làm thì áp dụng thế nào cho khỏi over-engineer? Em thường đi theo đúng 4 bước từ vấn đề đến giải pháp.
>
> [Chỉ lần lượt 4 thẻ 01 → 04]
> Một — Code Smell: đau thật rồi mới tách. Ví dụ switch/case phình to hoặc test rất cực.
> Hai — SOLID: gọi tên nguyên lý đang vỡ để biết gốc rễ vấn đề.
> Ba — Pattern vừa đủ: chọn đúng thứ giải quyết nỗi đau, đừng cố nhét cho đủ 23 pattern.
> Bốn — Thích nghi với stack: trong TypeScript và NestJS, tận dụng interface, Record và DI Container thay vì bê nguyên sơ đồ class kiểu Java.
>
> Bây giờ em sẽ áp đúng 4 bước này vào bài toán Payment Gateway.

### Slide 05 — Tiến hóa bài toán qua các Sprint (2 phút)
> Công bằng mà nói, hồi Sprint 1 chỉ có mỗi VNPay, viết thẳng trong 1 service hoàn toàn hợp lý. Khoảng 35 dòng, chạy ngon, ship kịp deadline.
>
> [Chỉ lần lượt từng mốc]
> Sprint 4 thêm MoMo — bắt đầu rẽ nhánh switch/case.
> Sprint 8 thêm Stripe — new Stripe() nằm cứng ngay trong service.
>
> Từ 35 dòng, PaymentService phình lên 148 dòng. Ngày mai thêm ZaloPay nữa thì lại phải mổ xẻ chính file đang xử lý tiền thật.
>
> Em mời mọi người cùng nhìn thẳng vào code 01-before ngay sau đây.

### Slide 06 — Code 01-before: payment.service.ts (2 phút)
> Đây là code 01-before của câu chuyện vừa rồi — em đã rút gọn còn khung chính để cả phòng dễ đọc.
>
> [Chỉ 2 vùng tô đỏ]
> Điểm thứ nhất: this.stripe = new Stripe(...) với getOrThrow nằm cứng ngay trong constructor. Thiếu biến môi trường là app không boot nổi.
> Điểm thứ hai: 2 khối switch (provider) lặp lại ở cả createPayment lẫn handleWebhook, trộn lẫn chuyện kiểm tra đơn với chi tiết kỹ thuật từng cổng.
>
> Khoan vội gọi tên pattern. Em cùng mọi người thử khám bệnh xem file này đang vi phạm những gì trước.
>
> [IDE] Mở src/payment/payment.service.ts trên branch 01-before (đủ 148 dòng) nếu muốn cho khán phòng xem chi tiết.

### Slide 07 — 3 Code Smell, 3 nguyên lý SOLID vỡ (3 phút)
> Đoạn code vừa rồi dính trọn 3 cái mùi kinh điển, tương ứng 3 chữ cái SOLID.
>
> S — Single Responsibility: file có quá nhiều lý do để sửa. VNPay đổi hash cũng sửa. Stripe nâng SDK cũng sửa. Nghiệp vụ đối soát đổi cũng sửa.
>
> O — Open/Closed: thêm một đối tác mới lại phải mổ vào code đang chạy ổn trên production. Hai dev làm hai cổng song song rất dễ conflict cùng một file.
>
> D — Dependency Inversion: đây là chỗ đau nhất khi làm thực tế. Nghiệp vụ lõi dính chặt mã lỗi và quy ước nhân 100 của VNPay. Chỉ muốn test lệch tiền thôi mà cũng phải mock cả Stripe SDK lẫn env.
>
> [Tương tác · 15 giây] Nếu mai PM giao thêm ZaloPay vào file này, mọi người ngại chỗ nào nhất ạ?
> [Lắng nghe 1–2 ý kiến rồi gật đầu nối tiếp] Đúng rồi — sửa chung file xử lý tiền thật rất dễ dính bug chéo.

### Slide 08 — Kiến trúc mới: 3 mảnh ghép vừa đủ (2 phút)
> Đây là bức tranh tổng thể sau khi refactor — em chỉ dùng đúng 3 mảnh ghép, không thêm tầng thừa.
>
> - Strategy: tách mỗi cổng thành một class độc lập (VnpayGateway, MomoGateway, StripeGateway), xóa sạch switch/case.
> - Adapter: chặn dữ liệu dị biệt của đối tác ở vòng ngoài và dịch về đúng một chuẩn nội bộ.
> - Factory + NestJS DI: chọn đúng cổng lúc chạy mà không phải tự gọi new Gateway.
>
> [Chỉ chiều mũi tên từ trái sang phải]
> PaymentService chỉ nói chuyện với interface PaymentGatewayStrategy thông qua Factory. Nó hoàn toàn không biết bên dưới đang gọi VNPay, MoMo hay Stripe.
>
> Giờ em sẽ đi nhanh từng mảnh một.

### Slide 09 — Bước 1: Đóng gói vào Strategy Contract (3 phút)
> Mảnh đầu tiên là bản hợp đồng chung: PaymentGatewayStrategy.
>
> Câu kinh điển trong Head First Design Patterns: "Encapsulate what varies" — cái gì hay thay đổi thì đóng gói nó lại. Ở đây, quy trình check đơn khá ổn định; còn cách gọi từng cổng thì thay đổi liên tục.
>
> [Chỉ dòng readonly provider]
> Để ý dòng nhỏ này: em để mỗi Gateway tự khai báo nó phục vụ cổng nào. Sang bước Factory, chính dòng này giúp em xóa luôn cả switch/case trong Factory.
>
> Về TypeScript: slide và repo đều dùng Record<string, unknown> thay cho any để an toàn kiểu hơn. Lên production nên validate sâu hơn bằng Zod hoặc type guard.
>
> [IDE] Mở src/payment/contracts/payment-gateway.interface.ts để xem đầy đủ các interface DTO đi kèm.

### Slide 10 — Bước 2: Chuẩn hóa dữ liệu 3 đối tác (2.5 phút)
> Nhìn bảng này là thấy rõ vì sao đối tác "mỗi ông một phách".
>
> VNPay báo thành công bằng chuỗi '00' và nhân tiền lên 100 — 100.000đ gửi đi thành 10.000.000; quên chia 100 khi đối soát là lệch gấp 100 lần. MoMo dùng số 0. Stripe lại gửi checkout.session.completed. Lưu ý với Stripe amount_total: VND là zero-decimal nên giữ nguyên; nếu thu USD hoặc EUR thì phải chia 100.
>
> [Tương tác · 5 giây] Ở đây có ai từng bị hỏi phân biệt Strategy và Adapter lúc phỏng vấn hay review PR chưa ạ?
>
> [Chỉ thanh chốt bên dưới]
> Cách nhớ gọn nhất: Strategy chọn "chạy thuật toán nào"; Adapter dịch "dữ liệu lệch pha về ngôn ngữ của hệ thống".

### Slide 11 — Bước 2: VnpayGateway.parseWebhook (2.5 phút)
> Trong NestJS thực tế, em gộp luôn hai vai Strategy và Adapter vào chung một class Gateway như VnpayGateway. Vừa gọn sạch, vừa không phải đẻ thêm một tầng class bọc dư thừa.
>
> [Chỉ dòng comment số 1 & số 2]
> Hai lưu ý quan trọng khi lên production:
> Một — verify chữ ký webhook phải đặt ngay đầu hàm hoặc tách thành Guard trước khi tin vào payload: VNPay dùng HMAC-SHA512, MoMo và ZaloPay dùng HMAC-SHA256, còn Stripe dùng stripe-signature từ rawBody.
> Hai — bản demo giản lược bước ép kiểu từ Record<string, unknown>; production nên validate bằng DTO hoặc Zod.
>
> [IDE] Mở vnpay.gateway.ts, momo.gateway.ts hoặc stripe.gateway.ts nếu khán phòng muốn xem hàm createPayment.

### Slide 12 — Bước 3: PaymentGatewayFactory (O(1) Map) (3 phút)
> Nhiều bạn viết Factory hay rơi vào một cái bẫy: bê nguyên switch/case từ Service sang Factory, rồi gọi new VnpayGateway(this.config) bên trong. Làm vậy Factory lại phải ôm hộ hàng tá dependency, và thêm cổng mới vẫn phải sửa Factory.
>
> [Chỉ constructor và Map]
> Ở đây Factory chỉ nhận mảng Gateway đã được NestJS DI tạo sẵn qua token PAYMENT_GATEWAYS. Nó nạp vào Map để tra cứu O(1), và fail-fast ngay lúc boot app nếu lỡ khai báo trùng provider.
>
> [IDE] Mở src/payment/payment-gateway.factory.ts khi cần xem toàn bộ file.

### Slide 13 — Bước 3: PaymentModule & NestJS DI (3 phút)
> Đây là chỗ thấy rõ nhất sức mạnh của NestJS DI, thay vì chỉ gắn @Injectable() mặc định.
>
> [Chỉ vùng tô xanh]
> Em khai báo Custom Provider bằng Symbol token PAYMENT_GATEWAYS. NestJS tự khởi tạo từng Gateway kèm dependency riêng của nó, gom thành mảng rồi đẩy vào Factory.
>
> Không switch/case. Không new Gateway thủ công.
>
> [IDE] Mở src/payment/payment.module.ts — file thật có thêm controllers: [PaymentController], OrderRepository và exports: [PaymentService].

### Slide 14 — PaymentService giảm ~60% LOC, 0 switch-case (2 phút)
> Đặt hai bản cạnh nhau: PaymentService giảm từ 148 dòng xuống còn 59 dòng — giảm hơn 60%, sạch bóng switch/case.
>
> [Dừng 2 giây cho khán phòng nhìn so sánh]
>
> Mọi người thử đọc hàm handleWebhook bên phải như đọc một đoạn nghiệp vụ:
> Một — lấy đúng gateway và chuẩn hóa webhook.
> Hai — giao dịch không thành công thì dừng.
> Ba — tìm đơn: không thấy thì báo NotFound; đã PAID rồi thì bỏ qua để đảm bảo Idempotency khi retry; lệch tiền thì báo Amount mismatch; khớp hết mới đánh dấu đã thanh toán.
>
> Lưu ý production cho Idempotency: check trạng thái PAID ở app chưa đủ chống race condition khi 2 webhook đến cùng lúc. Cần atomic DB update (WHERE status = 'PENDING') hoặc unique constraint trên transactionId.
>
> [IDE] Slide dùng bản khung rút gọn; mở src/payment/payment.service.ts (02-after) để xem đầy đủ.

### Slide 15 — Demo 1: Thêm ZaloPay — 0 dòng sửa lõi (2.5 phút)
> Nói lý thuyết đủ rồi — giờ em chuyển sang IDE chạy thật trên branch 02-after.
>
> [Thao tác Demo 1] Giả sử PM vừa giao thêm ZaloPay. Em làm đúng 3 bước:
> 1. Thêm ZALOPAY = 'ZALOPAY' vào enum PaymentProvider.
> 2. Copy file demo-snippets/zalopay.gateway.ts vào src/payment/gateways/.
> 3. Import và thêm ZaloPayGateway vào GATEWAY_PROVIDERS trong payment.module.ts.
>
> Bây giờ em chạy git add -N . && git diff --stat để Git hiện cả file mới. [Chỉ 2 dòng tô xanh] PaymentService và PaymentGatewayFactory giữ nguyên 0 dòng thay đổi.
>
> Nếu ai thắc mắc sao vẫn sửa enum và module: đó là Composition Root — nơi khai báo cấu hình. Còn phần nghiệp vụ lõi và điều phối hoàn toàn đóng với sửa đổi — đúng tinh thần Open/Closed thực tế.
>
> [Backup] Nếu lỡ thao tác chậm trên sân khấu: giữ nguyên diff trên slide hoặc bật nút Xem payment.module.ts (trong bản HTML).

### Slide 16 — Demo 2: Unit Test cô lập với Vitest (<5ms) (2.5 phút)
> [Thao tác Demo 2] Tiếp theo em chạy test trên branch 02-after.
>
> Nhờ đảo chiều phụ thuộc, chỉ cần truyền một fakeGateway vào PaymentGatewayFactory là test được ngay case lệch tiền, thiếu đơn hay webhook retry — không cần .env, không gọi mạng, không mock Stripe SDK.
>
> Mỗi test case chỉ tốn vài mili-giây (<5ms/test); cả file payment.service.spec.ts khoảng 8–15ms (chưa tính ~500ms khởi động Vitest).
>
> [IDE] Mở src/payment/payment.service.spec.ts để xem đủ 6 test case.
> [Backup] Nếu pnpm hỏi reinstall node_modules hoặc lỗi config, chạy thẳng ./node_modules/.bin/vitest run (hoặc thêm cờ --config.verify-deps-before-run=false).

### Slide 17 — TypeScript/NestJS khác Java cổ điển ra sao? (2 phút)
> Một lưu ý nhanh cho mọi người khi đọc Head First Design Patterns hay Refactoring.guru: đa số ví dụ kinh điển viết cho Java. Khi mang sang TypeScript và NestJS, giữ ý đồ — đừng chép nguyên sơ đồ class.
>
> Ví dụ dễ thấy nhất: chỉ có 3 kiểu format ngày hay tính giảm giá ngắn 2–3 dòng thì đừng đẻ 3 class + 1 Factory + 1 Interface. Một object Record<Key, Function> đã là Strategy Pattern rất gọn rồi.

### Slide 18 — Khi nào KHÔNG nên dùng Design Pattern? (2 phút)
> Trước khi kết thúc, em xin nói thật về mặt trái — kiến trúc nào cũng có giá.
>
> Thư mục src/payment tăng gần 3× số file code (từ 3 lên 8 file, chưa kể 3 file test); riêng 1 file PaymentService tách thành 6 file logic. Người mới bấm Cmd+Click vào createPayment sẽ nhảy tới interface thay vì code chạy thật.
>
> Nên quy tắc thực dụng là Rule of Three: lần 1 viết thẳng, lần 2 tạm chấp nhận, lần 3 (từ 3 biến thể thực sự, như lúc thêm Stripe ở Sprint 8) mới tách.
>
> [Dừng 2 giây]
> Code dễ đọc và dễ xóa luôn đáng giá hơn code nhồi nhiều Design Pattern.

### Slide 19 — Kết thúc & Q&A (5–10 phút)
> Trước khi qua Q&A, em xin chốt lại đúng 3 điều mang về:
> 1. Đau thật mới tách — đừng abstraction sớm, áp dụng Rule of Three.
> 2. Dùng vừa đủ: Strategy tách cổng, Adapter dịch dữ liệu, NestJS DI lắp ghép.
> 3. Tách nghiệp vụ khỏi SDK để test tiền nhanh, độc lập và an toàn.
>
> Cảm ơn mọi người đã lắng nghe và tương tác cùng em và Khang hôm nay. Source code 2 branch 01-before, 02-after và bộ slide em sẽ gửi ngay lên kênh chung của team.
>
> Giờ là phần Q&A — mọi người cứ đặt câu hỏi thoải mái nhé ạ!
>
> [Q&A mồi — nếu khán phòng im lặng lúc đầu] Ví dụ: "Nếu dự án có 2 cổng nhưng khác hẳn nghiệp vụ hoàn tiền thì có nên tách sớm không?" hoặc "Verify chữ ký webhook nên đặt trong Guard hay đầu hàm parseWebhook?"
