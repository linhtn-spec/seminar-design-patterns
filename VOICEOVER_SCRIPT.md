# Kịch bản Voiceover AI, Phụ đề & Cue Highlight (19 Slides)

**Phong cách:** Video thu sẵn (chuyển các câu tương tác giơ tay thành câu hỏi tu từ kèm khoảng nghỉ `1.5–2.0s`).  
**Người dẫn:** Thái Linh (xưng `em`), đồng thực hiện: Khang.  
**Tương thích:** ID trong cột `highlight` khớp 1-1 với thuộc tính `data-cue` (và hash `#<slide>:<cue_id>`) trong `slides/index.html`.  
**Tổng:** 19 slide · 71 segment · tổng khoảng nghỉ ~75.5s.

## Quy ước dùng cho AI TTS & Subtitle
- **Đọc (TTS):** Chỉ lấy nội dung mục **TTS** (văn sạch không tag sân khấu, đã Việt hóa ký hiệu kỹ thuật). Dùng `[pause: Xs]` để chèn khoảng lặng (`0.5–0.9s` chuyển ý, `1.5–2.0s` sau câu nhấn / chuyển slide).
- **Phụ đề (Subtitle):** Chỉ lấy nội dung mục **Subtitle** (giữ nguyên cú pháp `O(1)`, `Record<string, unknown>`, `<5ms`, `~3×`, đã ngắt gọn 1–2 dòng ~38–42 ký tự/dòng).
- **Highlight trên slide:** Khi render video từ `slides/index.html`, gọi `window.goToCue(slide, cueId)` (hoặc mở `#<slide>:<cueId>`) đúng lúc bắt đầu mỗi segment.

---

## Slide 01 — Từ Code Smell đến Design Pattern

### `s01_hook` · effect: `overview` · highlight: `s01_title`
- **TTS:** Ở đây có bao giờ anh chị hay các bạn sửa code tích hợp một cổng thanh toán, xong lỡ tay làm hỏng luồng của cổng khác chưa ạ? `[pause: 1.8s]`
- **Subtitle:** Đã bao giờ sửa 1 cổng thanh toán / mà lỡ làm hỏng cổng khác chưa?

### `s01_intro` · effect: `spotlight` · highlight: `s01_meta`
- **TTS:** Em là Thái Linh. Hôm nay cùng Khang chia sẻ buổi seminar Từ Code Smell đến Design Pattern trong NestJS. `[pause: 0.9s]`
- **Subtitle:** Em là Thái Linh — cùng Khang chia sẻ: / "Từ Code Smell đến Design Pattern"

### `s01_goal` · effect: `spotlight` · highlight: `s01_title`
- **TTS:** Mục tiêu hôm nay rất thực dụng: không ngồi học thuộc hai mươi ba pattern từ sách. Em và mọi người sẽ đi thẳng từ một service có mùi, khám bệnh, refactor từng bước và kiểm chứng bằng live demo. `[pause: 1.8s]`
- **Subtitle:** Không học thuộc 23 pattern từ sách: / soi code có mùi → refactor → live demo.

---

## Slide 02 — Lộ trình & Demo Repository

### `s02_agenda` · effect: `spotlight` · highlight: `s02_agenda`
- **TTS:** Lộ trình gồm năm phần chính: ba mươi tám phút nội dung, cộng bảy đến mười hai phút mở đầu và hỏi đáp. Tổng cộng khoảng bốn mươi lăm đến năm mươi phút. `[pause: 0.9s]`
- **Subtitle:** 5 phần · 38 phút nội dung / + 7–12 phút mở đầu & Q&A (45–50 phút)

### `s02_repo` · effect: `spotlight` · highlight: `s02_repo`
- **TTS:** Toàn bộ code demo nằm sẵn trên repo với hai nhánh không một gạch before và không hai gạch after, chạy NestJS mười hai, TypeScript và Vitest. `[pause: 1.6s]`
- **Subtitle:** Repo: branch 01-before → 02-after / NestJS 12 · TypeScript · Vitest

---

## Slide 03 — Design Pattern là gì? 3 nhóm GoF

### `s03_def` · effect: `spotlight` · highlight: `s03_def`
- **TTS:** Trước khi mở code, em xin thống nhất nhanh: Design Pattern thực chất là gì? Nó là giải pháp mẫu tái sử dụng cho các bài toán thiết kế lặp đi lặp lại. Không phải thư viện để cài bằng pnpm, cũng không phải code copy paste. Giá trị lớn nhất là tạo ra từ vựng chung cho cả team khi review PR. `[pause: 1.0s]`
- **Subtitle:** Design Pattern = giải pháp mẫu tái sử dụng. / Không phải thư viện — từ vựng chung khi review PR.

### `s03_c` · effect: `spotlight` · highlight: `s03_c`
- **TTS:** Sách Gang of Four có hai mươi ba pattern chia thành ba nhóm. Thứ nhất là Creational, nhóm Khởi tạo: tách logic tạo object khỏi nơi dùng. Hôm nay em dùng Factory kết hợp NestJS DI. `[pause: 0.7s]`
- **Subtitle:** C · Creational (Khởi tạo) / Hôm nay: Factory + DI

### `s03_s` · effect: `spotlight` · highlight: `s03_s`
- **TTS:** Thứ hai là Structural, nhóm Cấu trúc: lắp ghép các class khác giao diện. Hôm nay em dùng Adapter để chuẩn hóa webhook. `[pause: 0.7s]`
- **Subtitle:** S · Structural (Cấu trúc) / Hôm nay: Adapter (chuẩn hóa webhook)

### `s03_b` · effect: `spotlight` · highlight: `s03_b`
- **TTS:** Thứ ba là Behavioral, nhóm Hành vi: đóng gói và đổi hành vi lúc chạy. Hôm nay em dùng Strategy cho từng cổng thanh toán. `[pause: 0.9s]`
- **Subtitle:** B · Behavioral (Hành vi) / Hôm nay: Strategy

### `s03_solid` · effect: `spotlight` · highlight: `s03_solid`
- **TTS:** Nhớ một câu chốt: nguyên lý SOLID luôn đi trước. Pattern chỉ là cách cụ thể hóa nguyên lý đó. `[pause: 1.6s]`
- **Subtitle:** Nguyên lý (SOLID) đi trước / — Pattern là cách cụ thể hóa.

---

## Slide 04 — 4 bước áp dụng Design Pattern thực chiến

### `s04_step1` · effect: `spotlight` · highlight: `s04_step1`
- **TTS:** Vậy đi làm thì áp dụng thế nào cho khỏi over-engineer? Em luôn đi theo đúng bốn bước. Bước một là Code Smell: đau thật rồi mới tách. `[pause: 0.5s]`
- **Subtitle:** 01 · Vấn đề: Code Smell / Đau thật rồi mới tách.

### `s04_step2` · effect: `spotlight` · highlight: `s04_step2`
- **TTS:** Bước hai là SOLID: gọi tên nguyên lý đang vỡ để biết gốc rễ vấn đề. `[pause: 0.5s]`
- **Subtitle:** 02 · Nguyên lý: SOLID / SRP · OCP · DIP

### `s04_step3` · effect: `spotlight` · highlight: `s04_step3`
- **TTS:** Bước ba là Pattern vừa đủ: chọn đúng thứ giải quyết nỗi đau, đừng cố nhét cho đủ hai mươi ba pattern. `[pause: 0.5s]`
- **Subtitle:** 03 · Lựa chọn: Pattern vừa đủ / Đúng nỗi đau.

### `s04_step4` · effect: `spotlight` · highlight: `s04_step4`
- **TTS:** Bước bốn là thích nghi với stack: trong TypeScript và NestJS, tận dụng interface, Record và DI Container thay vì bê nguyên sơ đồ class kiểu Java. `[pause: 0.8s]`
- **Subtitle:** 04 · Thích nghi: TS & NestJS / Tận dụng DI & interface.

### `s04_compare` · effect: `spotlight` · highlight: `s04_compare`
- **TTS:** Tránh học thuộc rồi cố nhét hay tạo abstraction quá sớm. Bây giờ em sẽ áp đúng bốn bước này vào bài toán Payment Gateway. `[pause: 1.6s]`
- **Subtitle:** Tránh học thuộc, cố nhét hay abstraction sớm. / Áp dụng ngay với Payment Gateway.

---

## Slide 05 — Tiến hóa bài toán qua các Sprint

### `s05_sp1` · effect: `spotlight` · highlight: `s05_sp1`
- **TTS:** Công bằng mà nói, hồi Sprint một chỉ có mỗi VNPay, viết thẳng trong một service hoàn toàn hợp lý. Khoảng ba mươi lăm dòng, chạy ngon, ship kịp deadline. `[pause: 0.6s]`
- **Subtitle:** Sprint 1 · Chỉ VNPay / ~35 dòng, ship nhanh.

### `s05_sp4` · effect: `spotlight` · highlight: `s05_sp4`
- **TTS:** Sang Sprint bốn thêm MoMo, bắt đầu phải rẽ nhánh switch case. `[pause: 0.6s]`
- **Subtitle:** Sprint 4 · Thêm MoMo / Bắt đầu switch/case.

### `s05_sp8` · effect: `spotlight` · highlight: `s05_sp8`
- **TTS:** Đến Sprint tám thêm Stripe, đối tượng Stripe mới lại nằm cứng ngay trong service. `[pause: 0.6s]`
- **Subtitle:** Sprint 8 · Thêm Stripe / new Stripe() nằm cứng trong service.

### `s05_next` · effect: `spotlight` · highlight: `s05_next`
- **TTS:** Và nếu ngày mai cần thêm ZaloPay, em lại phải mổ xẻ chính file đang xử lý tiền thật. `[pause: 0.8s]`
- **Subtitle:** Ngày mai · Thêm ZaloPay? / Phải mổ xẻ chính file xử lý tiền thật.

### `s05_total` · effect: `spotlight` · highlight: `s05_total`
- **TTS:** Từ ba mươi lăm dòng, PaymentService đã phình lên một trăm bốn mươi tám dòng. Em mời mọi người cùng nhìn vào code không một gạch before ngay sau đây. `[pause: 1.6s]`
- **Subtitle:** Từ 35 dòng → 148 dòng / trong 1 file PaymentService.

---

## Slide 06 — Code 01-before: payment.service.ts

### `s06_stripe` · effect: `spotlight` · highlight: `s06_stripe`
- **TTS:** Đây là code không một gạch before, em đã rút gọn còn khung chính. Điểm thứ nhất: Stripe được khởi tạo cứng kèm getOrThrow ngay trong constructor. Thiếu biến môi trường là app không boot nổi. `[pause: 1.0s]`
- **Subtitle:** new Stripe(getOrThrow(...)) trong constructor / → thiếu .env là app không boot nổi.

### `s06_sw1` · effect: `spotlight` · highlight: `s06_sw1`
- **TTS:** Điểm thứ hai: khối switch provider xuất hiện lần đầu ở hàm createPayment, trộn lẫn kiểm tra đơn với ký hash và gọi SDK từng cổng. `[pause: 0.8s]`
- **Subtitle:** switch (provider) #1 ở createPayment: / trộn check đơn + ký hash + gọi SDK.

### `s06_sw2` · effect: `spotlight` · highlight: `s06_sw2`
- **TTS:** Rồi lặp lại lần thứ hai ở handleWebhook. Khoan vội gọi tên pattern, em cùng mọi người khám bệnh xem file này đang vi phạm những gì trước. `[pause: 1.6s]`
- **Subtitle:** switch (provider) #2 ở handleWebhook / → cùng khám bệnh xem vi phạm gì trước.

---

## Slide 07 — 3 Code Smell, 3 nguyên lý SOLID vỡ

### `s07_s` · effect: `spotlight` · highlight: `s07_s`
- **TTS:** Đoạn code vừa rồi dính trọn ba cái mùi kinh điển, tương ứng ba chữ cái SOLID. Chữ S, Single Responsibility: file có quá nhiều lý do để sửa. VNPay đổi hash cũng sửa, Stripe nâng SDK cũng sửa, đối soát đổi cũng sửa. `[pause: 0.8s]`
- **Subtitle:** S · SRP vỡ (Divergent Change) / Quá nhiều lý do để sửa cùng 1 file.

### `s07_o` · effect: `spotlight` · highlight: `s07_o`
- **TTS:** Chữ O, Open Closed: thêm đối tác mới lại phải mổ vào code đang chạy ổn trên production. Hai dev làm hai cổng song song rất dễ conflict cùng một file. `[pause: 0.8s]`
- **Subtitle:** O · OCP vỡ (Switch Statements) / Thêm cổng mới phải sửa code cũ.

### `s07_d` · effect: `spotlight` · highlight: `s07_d`
- **TTS:** Chữ D, Dependency Inversion: đây là chỗ đau nhất khi làm thực tế. Nghiệp vụ lõi dính chặt mã lỗi và quy ước nhân một trăm của VNPay. Chỉ muốn test lệch tiền thôi mà cũng phải mock cả Stripe SDK lẫn biến môi trường. `[pause: 1.0s]`
- **Subtitle:** D · DIP vỡ (Tight Coupling) / Test tiền phải mock cả Stripe & .env.

### `s07_q` · effect: `spotlight` · highlight: `s07_q`
- **TTS:** Hãy thử đặt mình vào tình huống đó: nếu ngày mai PM giao thêm ZaloPay và viết test lệch tiền Amount mismatch vào file này, bạn sẽ ngại sửa chỗ nào nhất? Chắc chắn là ngại đụng vào file đang xử lý tiền thật, rất dễ dính bug chéo. `[pause: 1.8s]`
- **Subtitle:** Mai thêm ZaloPay & test Amount mismatch, / bạn ngại sửa chỗ nào nhất?

---

## Slide 08 — Kiến trúc mới: 3 mảnh ghép vừa đủ

### `s08_service` · effect: `spotlight` · highlight: `s08_service`
- **TTS:** Đây là bức tranh tổng thể sau khi refactor. PaymentService ở lại tầng domain, chỉ lo kiểm tra đơn và đối soát. Không còn switch case, không còn SDK. `[pause: 0.6s]`
- **Subtitle:** PaymentService (DOMAIN) / 0 switch · 0 SDK.

### `s08_factory` · effect: `spotlight` · highlight: `s08_factory`
- **TTS:** Ở giữa là PaymentGatewayFactory kết hợp NestJS DI, giữ một Map để tra cứu cổng với độ phức tạp ô một. `[pause: 0.6s]`
- **Subtitle:** PaymentGatewayFactory + NestJS DI / Map · getGateway(p) O(1).

### `s08_strategy` · effect: `spotlight` · highlight: `s08_strategy`
- **TTS:** PaymentService chỉ nói chuyện với hợp đồng chung PaymentGatewayStrategy. Nó hoàn toàn không biết bên dưới đang gọi cổng nào. `[pause: 0.6s]`
- **Subtitle:** PaymentGatewayStrategy / + createPayment()  + parseWebhook()

### `s08_gateways` · effect: `spotlight` · highlight: `s08_gateways`
- **TTS:** Và ba cổng VNPay, MoMo, Stripe được tách thành ba class độc lập: VnpayGateway, MomoGateway và StripeGateway. `[pause: 0.7s]`
- **Subtitle:** VnpayGateway · MomoGateway · StripeGateway / (mỗi cổng 1 class độc lập).

### `s08_caps` · effect: `spotlight` · highlight: `s08_caps`
- **TTS:** Ba mảnh ghép vừa đủ: Strategy xóa switch case, Adapter chuẩn hóa dữ liệu, và Factory cùng DI loại bỏ hoàn toàn việc tự gọi new Gateway. `[pause: 1.6s]`
- **Subtitle:** Strategy · Adapter · Factory + DI / — vừa đủ, không thêm tầng thừa.

---

## Slide 09 — Bước 1: Đóng gói vào Strategy Contract

### `s09_quote` · effect: `spotlight` · highlight: `s09_quote`
- **TTS:** Mảnh đầu tiên là bản hợp đồng chung. Trong sách Head First Design Patterns có câu kinh điển: Encapsulate what varies, nghĩa là cái gì hay thay đổi thì đóng gói nó lại. `[pause: 0.8s]`
- **Subtitle:** “Encapsulate what varies.” / — Head First Design Patterns

### `s09_iface` · effect: `spotlight` · highlight: `s09_iface`
- **TTS:** Ở đây, quy trình kiểm tra đơn khá ổn định, còn cách gọi từng cổng thì đổi liên tục. Nên em gom hai phương thức createPayment và parseWebhook vào interface PaymentGatewayStrategy. `[pause: 0.7s]`
- **Subtitle:** PaymentGatewayStrategy: / createPayment() & parseWebhook().

### `s09_provider` · effect: `spotlight` · highlight: `s09_provider`
- **TTS:** Để ý dòng nhỏ readonly provider: em để mỗi Gateway tự khai báo nó phục vụ cổng nào. Chính dòng này sẽ giúp em xóa luôn cả switch case trong Factory. `[pause: 0.7s]`
- **Subtitle:** readonly provider: PaymentProvider / → giúp Factory tự nạp vào Map.

### `s09_unknown` · effect: `spotlight` · highlight: `s09_unknown`
- **TTS:** Về TypeScript: slide và repo đều dùng Record của string và unknown thay cho any để an toàn kiểu hơn. Lên production nên validate sâu hơn bằng Zod hoặc type guard. `[pause: 1.6s]`
- **Subtitle:** Dùng Record<string, unknown> thay any; / production nên validate qua Zod / type guard.

---

## Slide 10 — Bước 2: Chuẩn hóa dữ liệu 3 đối tác

### `s10_ok` · effect: `spotlight` · highlight: `s10_ok`
- **TTS:** Nhìn bảng này là thấy rõ vì sao đối tác mỗi ông một phách. VNPay báo thành công bằng chuỗi không không, MoMo dùng số không, còn Stripe lại gửi checkout session completed. `[pause: 0.8s]`
- **Subtitle:** OK: VNPay '00' | MoMo resultCode === 0 / Stripe checkout.session.completed

### `s10_amount` · effect: `spotlight` · highlight: `s10_amount`
- **TTS:** Nguy hiểm nhất là trường số tiền. VNPay nhân tiền lên một trăm: một trăm nghìn đồng gửi đi thành mười triệu, quên chia một trăm khi đối soát là lệch gấp một trăm lần. Còn với Stripe amount total, Việt Nam Đồng là tiền zero decimal nên giữ nguyên; nếu thu USD hoặc EUR thì phải chia một trăm. `[pause: 1.2s]`
- **Subtitle:** VNPay: *100 (100k → 10M), quên /100 lệch 100×. / Stripe: VND zero-decimal; USD/EUR phải /100.

### `s10_diff` · effect: `spotlight` · highlight: `s10_diff`
- **TTS:** Nếu từng phân vân cách phân biệt Strategy và Adapter khi phỏng vấn hay review PR, hãy nhớ gọn thế này: Strategy chọn chạy thuật toán nào; còn Adapter dịch dữ liệu lệch pha về ngôn ngữ của hệ thống. `[pause: 1.8s]`
- **Subtitle:** Strategy: chọn thuật toán lúc runtime. / Adapter: dịch payload về DTO nội bộ.

---

## Slide 11 — Bước 2: VnpayGateway.parseWebhook

### `s11_dto` · effect: `spotlight` · highlight: `s11_dto`
- **TTS:** Trong NestJS thực tế, em gộp luôn hai vai Strategy và Adapter vào chung một class Gateway như VnpayGateway, trả về đúng DTO NormalizedWebhookResult. `[pause: 0.7s]`
- **Subtitle:** Gộp Strategy + Adapter vào VnpayGateway, / trả về NormalizedWebhookResult.

### `s11_hmac` · effect: `spotlight` · highlight: `s11_hmac`
- **TTS:** Lưu ý sống còn khi lên production: bước một verify chữ ký webhook phải nằm ngay đầu hàm hoặc tách thành Guard trước khi tin vào payload. VNPay dùng HMAC SHA năm trăm mười hai, MoMo và ZaloPay dùng HMAC SHA hai trăm năm mươi sáu, còn Stripe dùng stripe signature từ rawBody. `[pause: 1.0s]`
- **Subtitle:** Verify chữ ký đầu hàm hoặc Guard: / VNPay SHA512 · MoMo/ZaloPay SHA256 · Stripe rawBody.

### `s11_map` · effect: `spotlight` · highlight: `s11_map`
- **TTS:** Sau khi xác thực xong mới chuyển đổi các trường và chặn quy ước nhân một trăm của VNPay ngay tại đây. `[pause: 0.7s]`
- **Subtitle:** Chặn quy ước vnp_Amount * 100 / ngay trong Adapter.

### `s11_prod` · effect: `spotlight` · highlight: `s11_prod`
- **TTS:** Bản demo giản lược phần ép kiểu từ Record string unknown. Khi đưa lên production nên validate chặt bằng DTO hoặc Zod. `[pause: 1.6s]`
- **Subtitle:** Production: verify chữ ký + validate unknown / qua DTO / Zod.

---

## Slide 12 — Bước 3: PaymentGatewayFactory (O(1) Map)

### `s12_ctor` · effect: `spotlight` · highlight: `s12_ctor`
- **TTS:** Nhiều bạn viết Factory hay rơi vào một cái bẫy: bê nguyên switch case từ Service sang Factory, rồi gọi new VnpayGateway bên trong. Ở đây, Factory chỉ nhận mảng Gateway đã được NestJS DI tạo sẵn qua token PAYMENT GATEWAYS, nạp vào Map và fail fast ngay lúc boot app nếu lỡ khai báo trùng provider. `[pause: 0.9s]`
- **Subtitle:** Nhận mảng Gateway từ DI → nạp Map. / Fail-fast nếu trùng provider lúc boot app.

### `s12_get` · effect: `spotlight` · highlight: `s12_get`
- **TTS:** Khi cần dùng, getGateway tra cứu trực tiếp trong Map với độ phức tạp ô một. Nếu không tìm thấy cổng thì ném ngay BadRequestException Unsupported payment provider. `[pause: 0.7s]`
- **Subtitle:** getGateway(provider): tra cứu O(1). / Thiếu cổng → BadRequestException.

### `s12_note` · effect: `spotlight` · highlight: `s12_note`
- **TTS:** Nhờ vậy Factory không phải ôm hộ ConfigService, HttpService hay Logger của từng cổng. `[pause: 1.6s]`
- **Subtitle:** Factory không ôm hộ ConfigService, / HttpService hay Logger của từng cổng.

---

## Slide 13 — Bước 3: PaymentModule & NestJS DI

### `s13_list` · effect: `spotlight` · highlight: `s13_list`
- **TTS:** Đây là chỗ thấy rõ nhất sức mạnh của NestJS DI. Em gom danh sách các class cổng thanh toán vào một mảng GATEWAY PROVIDERS. `[pause: 0.6s]`
- **Subtitle:** GATEWAY_PROVIDERS = / [VnpayGateway, MomoGateway, StripeGateway]

### `s13_token` · effect: `spotlight` · highlight: `s13_token`
- **TTS:** Sau đó khai báo Custom Provider bằng Symbol token PAYMENT GATEWAYS. NestJS tự khởi tạo từng Gateway kèm dependency riêng của nó, gom thành mảng rồi đẩy vào Factory. `[pause: 0.9s]`
- **Subtitle:** Custom Provider với Symbol(PAYMENT_GATEWAYS) / → NestJS DI tự gom mảng inject vào Factory.

### `s13_rule` · effect: `spotlight` · highlight: `s13_rule`
- **TTS:** Không switch case. Không new Gateway thủ công trong Factory. `[pause: 1.6s]`
- **Subtitle:** Tránh: new Gateway() trong Factory. / Nên: Symbol Token → DI tự inject.

---

## Slide 14 — PaymentService giảm ~60% LOC, 0 switch-case

### `s14_before` · effect: `spotlight` · highlight: `s14_before`
- **TTS:** Đặt hai bản cạnh nhau: PaymentService giảm từ một trăm bốn mươi tám dòng xuống còn năm mươi chín dòng, tức giảm hơn sáu mươi phần trăm và sạch bóng switch case. `[pause: 2.0s]`
- **Subtitle:** BEFORE: 148 LOC  →  AFTER: 59 LOC / (giảm ~60%, 0 switch-case).

### `s14_after_gw` · effect: `spotlight` · highlight: `s14_after_gw`
- **TTS:** Ở createPayment, em chỉ tìm đơn, lấy đúng gateway từ Factory và ủy quyền tạo link thanh toán. `[pause: 0.7s]`
- **Subtitle:** createPayment: tìm đơn → getGateway() / → ủy quyền tạo payment.

### `s14_after_wh` · effect: `spotlight` · highlight: `s14_after_wh`
- **TTS:** Hàm handleWebhook giờ đọc như một đoạn nghiệp vụ thuần: lấy gateway chuẩn hóa payload, thất bại thì dừng, không thấy đơn thì báo NotFound. `[pause: 0.7s]`
- **Subtitle:** handleWebhook: parseWebhook() → / fail thì dừng · thiếu đơn báo NotFound.

### `s14_idem` · effect: `spotlight` · highlight: `s14_idem`
- **TTS:** Nếu đơn đã PAID thì bỏ qua để đảm bảo idempotency khi retry. Lưu ý lên production cần atomic DB update hoặc unique constraint trên transactionId để chống race condition. `[pause: 0.9s]`
- **Subtitle:** order.status === 'PAID' → bỏ qua. / Production: atomic DB update hoặc unique constraint.

### `s14_pay` · effect: `spotlight` · highlight: `s14_pay`
- **TTS:** Cuối cùng, số tiền lệch thì báo Amount mismatch, khớp hết mới đánh dấu đã thanh toán. `[pause: 1.6s]`
- **Subtitle:** Đối soát amount !== res.amount → / Amount mismatch · khớp mới markAsPaid().

---

## Slide 15 — Demo 1: Thêm ZaloPay — 0 dòng sửa lõi

### `s15_steps` · effect: `spotlight` · highlight: `s15_steps`
- **TTS:** Giờ kiểm chứng trực tiếp trên nhánh không hai gạch after. Giả sử PM vừa giao thêm ZaloPay, em làm đúng ba bước: thêm ZALOPAY vào enum PaymentProvider, copy file zalopay gateway vào thư mục gateways, rồi đăng ký ZaloPayGateway trong payment module. `[pause: 0.8s]`
- **Subtitle:** Thêm ZaloPay trong 3 bước: / 1. Enum · 2. Copy file · 3. Đăng ký Module.

### `s15_diff` · effect: `spotlight` · highlight: `s15_diff`
- **TTS:** Chạy lệnh git add trừ N chấm rồi git diff trừ trừ stat để Git hiện cả file mới. Chỉ đúng ba file thay đổi: thêm một dòng enum, một file gateway mới bốn mươi hai dòng, và hai dòng trong module. `[pause: 0.8s]`
- **Subtitle:** git add -N . && git diff --stat: / +1 enum · 42 dòng file mới · +2 module.

### `s15_zero` · effect: `spotlight` · highlight: `s15_zero`
- **TTS:** Còn PaymentService và PaymentGatewayFactory giữ nguyên không dòng thay đổi. `[pause: 0.9s]`
- **Subtitle:** PaymentService        → 0 lines changed / PaymentGatewayFactory → 0 lines changed

### `s15_ocp` · effect: `spotlight` · highlight: `s15_ocp`
- **TTS:** Việc sửa enum và module chỉ nằm ở Composition Root, nơi khai báo cấu hình. Nghiệp vụ lõi và tầng điều phối hoàn toàn đóng với sửa đổi, đúng tinh thần Open Closed thực tế. `[pause: 1.6s]`
- **Subtitle:** OCP: 0 dòng business logic bị sửa / — chỉ đăng ký ở composition root.

---

## Slide 16 — Demo 2: Unit Test cô lập với Vitest (<5ms)

### `s16_fake` · effect: `spotlight` · highlight: `s16_fake`
- **TTS:** Tiếp theo là kiểm chứng bằng unit test. Nhờ đảo chiều phụ thuộc, em chỉ cần tạo một fakeGateway giả lập webhook lệch tiền năm mươi nghìn cho đơn một trăm nghìn. `[pause: 0.7s]`
- **Subtitle:** Tạo fakeGateway giả lập gian lận: / đơn 100.000đ nhưng webhook báo 50.000đ.

### `s16_wire` · effect: `spotlight` · highlight: `s16_wire`
- **TTS:** Truyền thẳng fakeGateway vào PaymentGatewayFactory rồi khởi tạo PaymentService. `[pause: 0.6s]`
- **Subtitle:** new PaymentGatewayFactory([fakeGateway]) / → new PaymentService(factory, orderRepo)

### `s16_assert` · effect: `spotlight` · highlight: `s16_assert`
- **TTS:** Và khẳng định hàm handleWebhook ném đúng BadRequestException Amount mismatch. `[pause: 0.8s]`
- **Subtitle:** handleWebhook ném đúng / BadRequestException('Amount mismatch').

### `s16_note` · effect: `spotlight` · highlight: `s16_note`
- **TTS:** Không cần file env, không gọi mạng, không mock Stripe SDK. Mỗi test case chỉ tốn vài mili giây, dưới năm mili giây mỗi test. `[pause: 1.6s]`
- **Subtitle:** Không .env · Không mạng · Không mock Stripe SDK / Mỗi test case chỉ tốn <5ms.

---

## Slide 17 — TypeScript/NestJS khác Java cổ điển ra sao?

### `s17_types` · effect: `spotlight` · highlight: `s17_types`
- **TTS:** Một lưu ý nhanh khi đọc Head First Design Patterns hay Refactoring guru: đa số ví dụ kinh điển viết cho Java. Sang TypeScript và NestJS, ta dùng một interface nhẹ thay cho cây abstract class dài, và dùng DI Container kèm Symbol Token thay vì tự gọi new trong Factory. `[pause: 0.8s]`
- **Subtitle:** TypeScript/NestJS: 1 interface nhẹ, / DI Container + Symbol Token thay vì new.

### `s17_small` · effect: `spotlight` · highlight: `s17_small`
- **TTS:** Nếu bài toán nhỏ, chỉ vài dòng format ngày hay tính giảm giá, đừng đẻ ba class cộng Factory. Một object Record từ khóa sang hàm đã là Strategy Pattern rất gọn. `[pause: 0.7s]`
- **Subtitle:** Strategy nhỏ → chỉ cần object map / Record<Key, Fn> là đủ.

### `s17_adapter` · effect: `spotlight` · highlight: `s17_adapter`
- **TTS:** Và với Adapter, có thể gộp gọn vào cùng một class Gateway thay vì tách hai tầng class bọc nhau. `[pause: 1.6s]`
- **Subtitle:** Adapter: gộp gọn vào 1 class Gateway.

---

## Slide 18 — Khi nào KHÔNG nên dùng Design Pattern?

### `s18_cost` · effect: `spotlight` · highlight: `s18_cost`
- **TTS:** Trước khi kết thúc, em xin nói thật về mặt trái vì kiến trúc nào cũng có giá. Thư mục payment tăng gần gấp ba lần số file code, từ ba lên tám file, chưa kể ba file test; riêng một file PaymentService tách thành sáu file logic. Người mới bấm Command Click sẽ nhảy tới interface thay vì code chạy thật. `[pause: 0.9s]`
- **Subtitle:** Tăng ~3× số file code (3 → 8, chưa kể test). / Cmd+Click chỉ nhảy tới interface.

### `s18_rule` · effect: `spotlight` · highlight: `s18_rule`
- **TTS:** Nên quy tắc thực dụng là Rule of Three: lần một viết thẳng, lần hai tạm chấp nhận, từ ba biến thể thực sự trở lên mới tách. Nếu sản phẩm chỉ dùng một cổng cố định, cứ viết đơn giản nhất có thể. `[pause: 1.8s]`
- **Subtitle:** Rule of Three: tách khi có ≥ 3 biến thể. / 1 cổng cố định → giữ đơn giản.

### `s18_quote` · effect: `spotlight` · highlight: `s18_quote`
- **TTS:** Code dễ đọc và dễ xóa luôn đáng giá hơn code nhồi nhiều Design Pattern. `[pause: 2.0s]`
- **Subtitle:** “Code dễ đọc và dễ xóa quan trọng hơn / code nhồi nhiều Design Pattern.”

---

## Slide 19 — Cảm ơn & Q&A

### `s19_title` · effect: `spotlight` · highlight: `s19_title`
- **TTS:** Trước khi kết thúc, em xin chốt lại ba điều mang về. Một: đau thật mới tách theo Rule of Three. Hai: dùng vừa đủ Strategy, Adapter và NestJS DI. Ba: tách nghiệp vụ khỏi SDK để test tiền nhanh, độc lập và an toàn. Cảm ơn mọi người đã lắng nghe cùng em và Khang hôm nay. `[pause: 1.0s]`
- **Subtitle:** 3 điều: Rule of Three · Pattern vừa đủ · Test sạch. / Cảm ơn đã lắng nghe cùng em và Khang!

### `s19_qa` · effect: `spotlight` · highlight: `s19_qa`
- **TTS:** Nếu muốn thảo luận thêm, đây là hai câu hỏi gợi mở: khi có hai cổng nhưng khác hẳn nghiệp vụ hoàn tiền thì có nên tách sớm không? Và bước verify chữ ký webhook nên đặt trong Guard hay ngay đầu hàm parseWebhook? `[pause: 1.2s]`
- **Subtitle:** Gợi mở Q&A: 2 cổng khác nghiệp vụ hoàn tiền? / Verify chữ ký ở Guard hay đầu parseWebhook?

### `s19_meta` · effect: `spotlight` · highlight: `s19_meta`
- **TTS:** Toàn bộ source code hai nhánh không một gạch before, không hai gạch after và bộ slide đều có sẵn trong repo. Hẹn gặp lại mọi người ở buổi chia sẻ tiếp theo. `[pause: 2.0s]`
- **Subtitle:** Repo: 01-before → 02-after / NestJS 12 · TypeScript · Vitest

---
