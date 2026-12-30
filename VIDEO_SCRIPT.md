# Kịch bản Video Đào tạo Nội bộ — Design Patterns trong NestJS

**Tiêu đề đề xuất:** Từ Code Smell đến Design Pattern trong NestJS: Refactor Payment Gateway (148 → 59 dòng)  
**Người dẫn:** Thái Linh (xưng `em`), đồng thực hiện: Khang  
**Đối tượng:** Anh chị và các bạn dev trong team (backend / fullstack, làm việc với TypeScript & NestJS)  
**Định dạng:** Video chia sẻ kiến thức nội bộ (bám đủ **19 slide** + B-roll IDE thực tế)  
**Thời lượng mục tiêu:** **~22–24 phút** (tốc độ nói ~130–145 từ/phút, có khoảng nghỉ cho mắt đọc code)

> **Liên kết với bộ tài liệu trong repo:**
> - **`VIDEO_SCRIPT.md`** *(file này)*: kịch bản sản xuất video (Cold Open, Chapters, B-roll IDE, hướng dẫn dựng & metadata).
> - **`VOICEOVER_SCRIPT.md`**: dữ liệu thô tách 71 segment / 161 cue cho AI TTS & phụ đề tự động.
> - **`SPEAKER_SCRIPT.md`**: kịch bản đứng thuyết trình live (có tương tác phòng họp, backup sân khấu, Q&A).
> - **`slides/index.html`**: nguồn quay slide tích hợp Spotlight (`H`) + Phụ đề (`C`) + hash `#<slide>:<cue_id>`.

---

## Cấu hình quay & dựng video (Production Brief)

- **Khung hình:** `1920×1080` (16:9), `30fps`, zoom chữ IDE khoảng `125–140%` để đọc rõ trên laptop/điện thoại.
- **Audio:** Giọng đọc rõ, ấm; nhạc nền instrumental nhẹ `-24 dB` chỉ ở **Scene 00 (Cold Open)** và **Scene 19 (Outro)**, fade out khi vào phần code.
- **Chế độ quay slide (`slides/index.html`):**
  - Bật **Spotlight (`H`)** để làm dịu vùng không nói tới.
  - Nếu dùng phụ đề tự động (`.srt`/CapCut) → tắt **`CC (C)`** trên HTML để tránh 2 lớp phụ đề đè nhau. Nếu quay trực tiếp không thêm `.srt` → bật **`CC (C)`** (đã đồng bộ đủ 161 câu thoại).
- **Nhịp nghỉ chuẩn khi đọc/dựng:** `0.5–0.8s` khi chuyển ý trong cùng slide, `1.5–2.0s` sau câu nhấn hoặc khi cắt cảnh sang IDE / slide mới.

---

## Danh sách Chapters (dán thẳng vào mô tả video)

```text
00:00  Cold Open: Khi sửa 1 cổng thanh toán làm vỡ cả hệ thống
00:30  Giới thiệu & Lộ trình video (Slide 01–02)
01:30  Nền tảng: Design Pattern là gì & 4 bước thực chiến (Slide 03–04)
03:50  Bài toán thực tế: Từ 35 → 148 dòng & 3 mùi code (Slide 05–07)
07:05  Kiến trúc sau refactor: 3 mảnh ghép vừa đủ (Slide 08)
08:25  Bước 1 — Strategy Contract (Slide 09)
09:50  Bước 2 — Adapter: Chuẩn hóa dữ liệu 3 đối tác (Slide 10–11)
12:25  Bước 3 — Factory O(1) Map & NestJS DI (Slide 12–13)
15:00  So sánh trực diện: 148 → 59 LOC (Slide 14)
16:40  Demo thực tế 1 — Thêm ZaloPay với 0 dòng sửa lõi (Slide 15)
18:35  Demo thực tế 2 — Unit Test Vitest cô lập <5ms/test (Slide 16)
20:10  TypeScript/NestJS khác Java cổ điển & Trade-offs (Slide 17–18)
22:25  3 điều mang về & Thảo luận nội bộ (Slide 19)
```

---

## Kịch bản chi tiết từng cảnh (Cold Open + 19 Slides)

### Scene 00 — Cold Open / Hook (`00:00 – 00:30`)
- **Hình ảnh & B-roll:**
  - `00:00–00:10`: Quay terminal nhánh `01-before` chạy app thiếu `.env` → hiện lỗi đỏ `TypeError: Configuration key "STRIPE_SECRET_KEY" does not exist`.
  - `00:10–00:22`: Split-screen nhanh 2 khung `01-before (148 LOC)` ↔ `02-after (59 LOC)` (hoặc `#14:s14_before`).
  - `00:22–00:30`: Lower-third title card: *"Từ Code Smell đến Design Pattern — Payment Gateway (NestJS 12)"*.
- **Lời thoại:**
  > Ở đây có bao giờ anh chị hay các bạn sửa code tích hợp một cổng thanh toán, xong lỡ tay làm hỏng luồng của cổng khác chưa ạ? Hoặc chỉ muốn viết một test kiểm tra lệch tiền thôi mà phải dựng cả `.env` lẫn mock Stripe SDK? *(nghỉ 1.2s)* Trong video này, em sẽ đi từ một `PaymentService` dài **148 dòng** đang dính lỗi như vậy, rồi từng bước refactor xuống còn **59 dòng** — không thêm tầng thừa, và thêm cổng mới với **0 dòng sửa code lõi**.
- **Nhịp dựng:** Nhạc nền `-24 dB` nhẹ, tiếng *whoosh* gọn khi chuyển sang split-screen, fade out nhạc ở `00:29`.

---

### Scene 01 — Bìa & Giới thiệu (`00:30 – 01:00`) · Slide 01
- **Hình ảnh / Cue:**
  - `#1:s01_hook` → `#1:s01_intro` → `#1:s01_goal`
- **Lời thoại:**
  > Em là Thái Linh. Hôm nay cùng Khang chia sẻ lại chủ đề *"Từ Code Smell đến Design Pattern"* trong NestJS dành cho team mình.
  >
  > Mục tiêu của video này rất thực dụng: không ngồi học thuộc 23 pattern từ sách. Em và mọi người sẽ đi thẳng từ một service có mùi, khám bệnh, refactor từng bước và kiểm chứng trực tiếp trên code demo.
- **Nhịp dựng:** Dừng `1.2s` sau `#1:s01_goal`, chuyển cảnh crossfade sang Slide 02.

---

### Scene 02 — Lộ trình & Demo Repo (`01:00 – 01:30`) · Slide 02
- **Hình ảnh / Cue:**
  - `#2:s02_agenda` → `#2:s02_repo`
  - *B-roll tùy chọn (3s):* chớp nhanh cửa sổ VS Code với 2 branch `01-before` và `02-after`.
- **Lời thoại:**
  > Nội dung gồm 5 phần chính đi từ tổng quan, đặt vấn đề, refactor 3 lớp pattern, so sánh trực diện kèm live demo, đến thực chiến TypeScript và trade-offs. Toàn bộ source code nằm sẵn trên 2 nhánh `01-before` và `02-after`, chạy NestJS 12, TypeScript 6 và Vitest — anh chị có thể kéo về chạy song song cùng video.
- **Nhịp dựng:** Text callout góc trên phải: `Branch: 01-before → 02-after`. Dừng `1.5s`.

---

### Scene 03 — Design Pattern là gì? 3 nhóm GoF (`01:30 – 02:55`) · Slide 03
- **Hình ảnh / Cue:**
  - `#3:s03_def` → `#3:s03_c` → `#3:s03_s` → `#3:s03_b` → `#3:s03_solid`
- **Lời thoại:**
  > Trước khi mở code, em xin thống nhất nhanh: Design Pattern thực chất là gì? Nó là giải pháp mẫu tái sử dụng cho những bài toán thiết kế lặp đi lặp lại. Không phải thư viện để cài bằng `pnpm`, cũng không phải đoạn code copy-paste. Giá trị lớn nhất của nó là tạo ra **từ vựng chung** cho cả team — khi review PR, chỉ cần nói *"chỗ này tách Strategy với Adapter đi"* là ai cũng hình dung ra cấu trúc ngay.
  >
  > Sách *Gang of Four* có 23 pattern chia làm 3 nhóm:
  > - **Creational (Khởi tạo):** tách logic tạo object khỏi nơi dùng — hôm nay em dùng **Factory + NestJS DI**.
  > - **Structural (Cấu trúc):** lắp ghép các class khác giao diện — hôm nay em dùng **Adapter** để chuẩn hóa webhook.
  > - **Behavioral (Hành vi):** đóng gói và đổi hành vi lúc chạy — hôm nay em dùng **Strategy** cho từng cổng thanh toán.
  >
  > Nhớ một câu chốt: nguyên lý **SOLID** luôn đi trước. Pattern chỉ là cách cụ thể hóa nguyên lý đó.
- **Nhịp dựng:** Mỗi cột sáng `0.7s` trước khi chuyển tiếp. Dừng `1.5s` ở thanh chốt `SOLID`.

---

### Scene 04 — 4 bước áp dụng Design Pattern thực chiến (`02:55 – 03:50`) · Slide 04
- **Hình ảnh / Cue:**
  - `#4:s04_step1` → `#4:s04_step2` → `#4:s04_step3` → `#4:s04_step4` → `#4:s04_compare`
- **Lời thoại:**
  > Đi làm thì áp dụng thế nào cho khỏi over-engineer? Em luôn đi đúng 4 bước theo chiều từ vấn đề đến giải pháp:
  > 1. **Code Smell:** đau thật rồi mới tách — ví dụ `switch/case` phình to hoặc test rất cực.
  > 2. **SOLID:** gọi tên nguyên lý đang vỡ để biết gốc rễ vấn đề.
  > 3. **Pattern vừa đủ:** chọn đúng thứ giải quyết nỗi đau, đừng cố nhét đủ 23 pattern.
  > 4. **Thích nghi với stack:** trong TypeScript và NestJS, tận dụng `interface`, `Record` và DI Container thay vì bê nguyên sơ đồ class kiểu Java.
  >
  > Tránh học thuộc rồi cố nhét hay tạo abstraction quá sớm. Giờ em áp đúng 4 bước này vào bài toán Payment Gateway.
- **Nhịp dựng:** Dừng `1.5s` trước khi sang chương 2 (`02 · Đặt vấn đề`).

---

### Scene 05 — Tiến hóa bài toán qua các Sprint (`03:50 – 04:45`) · Slide 05
- **Hình ảnh / Cue:**
  - `#5:s05_sp1` → `#5:s05_sp4` → `#5:s05_sp8` → `#5:s05_next` → `#5:s05_total`
- **Lời thoại:**
  > Công bằng mà nói, hồi **Sprint 1** chỉ có mỗi VNPay, viết thẳng trong 1 service hoàn toàn hợp lý — khoảng 35 dòng, chạy ngon, ship kịp deadline.
  >
  > Sang **Sprint 4** thêm MoMo, bắt đầu phải rẽ nhánh `switch/case`. Đến **Sprint 8** thêm Stripe, `new Stripe()` nằm cứng ngay trong service. Và nếu ngày mai cần thêm ZaloPay, em lại phải mổ xẻ chính file đang xử lý tiền thật.
  >
  > Từ 35 dòng, `PaymentService` đã phình lên **148 dòng**. Em mời mọi người nhìn thẳng vào code `01-before` ngay sau đây.
- **Nhịp dựng:** Nhấn số `35 → 148` bằng pause `0.8s` rồi chuyển Slide 06.

---

### Scene 06 — Code `01-before`: `payment.service.ts` (`04:45 – 05:50`) · Slide 06
- **Hình ảnh / Cue & B-roll:**
  - `#6:s06_stripe` → `#6:s06_sw1` → `#6:s06_sw2`
  - *B-roll IDE (8–10s):* cuộn nhanh file `src/payment/payment.service.ts` trên nhánh `01-before` (148 dòng) cho thấy độ dài thực tế, rồi quay lại slide.
- **Lời thoại:**
  > Đây là khung code chính của `01-before`. Điểm thứ nhất: `this.stripe = new Stripe(...)` với `getOrThrow('STRIPE_SECRET_KEY')` nằm cứng ngay trong constructor — thiếu biến môi trường là app không boot nổi như đoạn lỗi đầu video.
  >
  > Điểm thứ hai: khối `switch (provider)` xuất hiện lần đầu ở `createPayment`, trộn lẫn kiểm tra đơn với ký hash và gọi SDK từng cổng; rồi lặp lại lần thứ hai ở `handleWebhook`.
  >
  > Khoan vội gọi tên pattern — em cùng mọi người khám bệnh xem file này đang vi phạm những gì trước.
- **Nhịp dựng:** Zoom nhẹ 108% khi rọi dòng `s06_stripe`. Dừng `1.5s`.

---

### Scene 07 — 3 Code Smell, 3 nguyên lý SOLID vỡ (`05:50 – 07:05`) · Slide 07
- **Hình ảnh / Cue:**
  - `#7:s07_s` → `#7:s07_o` → `#7:s07_d` → `#7:s07_q`
- **Lời thoại:**
  > Đoạn code vừa rồi dính trọn 3 cái mùi kinh điển, tương ứng 3 chữ cái SOLID:
  > - **S — Single Responsibility:** file có quá nhiều lý do để sửa. VNPay đổi hash cũng sửa, Stripe nâng SDK cũng sửa, đối soát đổi cũng sửa.
  > - **O — Open/Closed:** thêm một đối tác mới lại phải mổ vào code đang chạy ổn trên production. Hai dev làm hai cổng song song rất dễ conflict cùng một file.
  > - **D — Dependency Inversion:** đây là chỗ đau nhất khi làm thực tế. Nghiệp vụ lõi dính chặt mã lỗi và quy ước nhân 100 của VNPay. Chỉ muốn test lệch tiền thôi mà cũng phải mock cả Stripe SDK lẫn `.env`.
  >
  > Hãy thử đặt mình vào tình huống đó: nếu ngày mai PM giao thêm ZaloPay và viết test lệch tiền `Amount mismatch` vào file này, anh chị sẽ ngại sửa chỗ nào nhất? Chắc chắn là ngại đụng vào file đang xử lý tiền thật, rất dễ dính bug chéo.
- **Nhịp dựng:** Dừng `1.8s` sau câu hỏi ở `#7:s07_q`.

---

### Scene 08 — Kiến trúc mới: 3 mảnh ghép vừa đủ (`07:05 – 08:25`) · Slide 08
- **Hình ảnh / Cue:**
  - `#8:s08_service` → `#8:s08_factory` → `#8:s08_strategy` → `#8:s08_gateways` → `#8:s08_caps`
- **Lời thoại:**
  > Đây là bức tranh tổng thể sau khi refactor — em chỉ dùng đúng 3 mảnh ghép, không thêm tầng thừa:
  > - **`PaymentService`** ở lại tầng domain, chỉ lo kiểm tra đơn và đối soát: 0 switch, 0 SDK.
  > - Ở giữa là **`PaymentGatewayFactory`** kết hợp NestJS DI, giữ một `Map` để tra cứu cổng với độ phức tạp `O(1)`.
  > - `PaymentService` chỉ nói chuyện với hợp đồng chung **`PaymentGatewayStrategy`**, hoàn toàn không biết bên dưới đang gọi cổng nào.
  > - Và 3 cổng được tách thành 3 class độc lập: **`VnpayGateway`**, **`MomoGateway`** và **`StripeGateway`**.
  >
  > Strategy xóa `switch/case`, Adapter chuẩn hóa dữ liệu, và Factory + DI loại bỏ hoàn toàn việc tự gọi `new Gateway`.
- **Nhịp dựng:** Pause `1.5s`, chuyển sang phần chi tiết từng lớp (`03 · Bước 1`).

---

### Scene 09 — Bước 1: Đóng gói vào Strategy Contract (`08:25 – 09:50`) · Slide 09
- **Hình ảnh / Cue & B-roll:**
  - `#9:s09_quote` → `#9:s09_iface` → `#9:s09_provider` → `#9:s09_unknown`
  - *B-roll IDE (5s):* mở `src/payment/contracts/payment-gateway.interface.ts` lướt qua 3 DTO đi kèm (`CreatePaymentInput`, `CreatePaymentResult`, `NormalizedWebhookResult`).
- **Lời thoại:**
  > Mảnh đầu tiên là bản hợp đồng chung `PaymentGatewayStrategy`. Trong sách *Head First Design Patterns* có câu kinh điển: *"Encapsulate what varies"* — cái gì hay thay đổi thì đóng gói nó lại. Ở đây quy trình check đơn khá ổn định, còn cách gọi từng cổng thì thay đổi liên tục.
  >
  > Để ý dòng nhỏ **`readonly provider`**: em để mỗi Gateway tự khai báo nó phục vụ cổng nào. Chính dòng này sẽ giúp em xóa luôn cả `switch/case` trong Factory ở bước 3.
  >
  > Về TypeScript: cả slide lẫn repo đều dùng `Record<string, unknown>` thay cho `any` để an toàn kiểu hơn. Lên production thì anh chị nên validate sâu hơn bằng Zod hoặc type guard.
- **Nhịp dựng:** Text callout nhỏ khi nói tới `readonly provider`: *"Key tự đăng ký vào Map"*.

---

### Scene 10 — Bước 2: Chuẩn hóa dữ liệu 3 đối tác (`09:50 – 11:10`) · Slide 10
- **Hình ảnh / Cue:**
  - `#10:s10_ok` → `#10:s10_amount` → `#10:s10_diff`
- **Lời thoại:**
  > Nhìn bảng này là thấy rõ vì sao đối tác "mỗi ông một phách". VNPay báo thành công bằng chuỗi `'00'`, MoMo dùng số `0`, còn Stripe lại gửi `checkout.session.completed`.
  >
  > Nguy hiểm nhất là trường **số tiền**. VNPay nhân tiền lên 100: **100.000đ** gửi đi thành **10.000.000**, quên chia 100 khi đối soát là lệch gấp 100 lần. Còn với Stripe `amount_total`, VND là tiền *zero-decimal* nên giữ nguyên; nếu team thu USD hoặc EUR thì phải chia 100.
  >
  > Nếu từng phân vân phân biệt Strategy và Adapter khi review PR, anh chị cứ nhớ gọn thế này: **Strategy** chọn *"chạy thuật toán nào"*; **Adapter** dịch *"dữ liệu lệch pha về ngôn ngữ của hệ thống"*.
- **Nhịp dựng:** Nhấn popup số nhỏ: `100.000đ × 100 = 10.000.000`. Dừng `1.8s` ở `#10:s10_diff`.

---

### Scene 11 — Bước 2: `VnpayGateway.parseWebhook` (`11:10 – 12:25`) · Slide 11
- **Hình ảnh / Cue & B-roll:**
  - `#11:s11_dto` → `#11:s11_hmac` → `#11:s11_map` → `#11:s11_prod`
  - *B-roll IDE (8s):* mở song song tab `vnpay.gateway.ts`, `momo.gateway.ts`, `stripe.gateway.ts` lướt qua phần `parseWebhook` (nhấn đoạn narrow `raw.data` trong `stripe.gateway.ts`).
- **Lời thoại:**
  > Trong NestJS thực tế, em gộp luôn 2 vai Strategy và Adapter vào chung một class Gateway như `VnpayGateway`, trả về đúng DTO `NormalizedWebhookResult` — gọn sạch, không đẻ thêm tầng class bọc dư thừa.
  >
  > Lưu ý sống còn khi lên production: bước 1 **verify chữ ký webhook** phải nằm ngay đầu hàm hoặc tách thành Guard trước khi tin vào payload. Anh chị nhớ kỹ từng cổng trong repo: **VNPay** dùng `HMAC-SHA512`, **MoMo và ZaloPay** dùng `HMAC-SHA256`, còn **Stripe** dùng `stripe-signature` từ `rawBody`.
  >
  > Xác thực xong mới chuyển đổi các trường và chặn quy ước `×100` của VNPay ngay tại đây. Bản demo giản lược phần ép kiểu từ `Record<string, unknown>`; khi đưa lên production nên validate chặt bằng DTO hoặc Zod.
- **Nhịp dựng:** Overlay badge bảo mật nhỏ cạnh dòng `s11_hmac`: `VNPay: SHA512 · MoMo/ZaloPay: SHA256 · Stripe: rawBody`.

---

### Scene 12 — Bước 3: `PaymentGatewayFactory` (`O(1)` Map) (`12:25 – 13:50`) · Slide 12
- **Hình ảnh / Cue:**
  - `#12:s12_ctor` → `#12:s12_get` → `#12:s12_note`
- **Lời thoại:**
  > Nhiều bạn viết Factory hay rơi vào một cái bẫy: bê nguyên `switch/case` từ Service sang Factory, rồi gọi `new VnpayGateway(...)` bên trong. Làm vậy thì thêm cổng mới vẫn phải sửa Factory.
  >
  > Ở đây, `PaymentGatewayFactory` chỉ nhận mảng Gateway đã được NestJS DI tạo sẵn qua token `PAYMENT_GATEWAYS`, nạp vào `Map` và **fail-fast** ngay lúc boot app nếu lỡ khai báo trùng provider (`Duplicate payment gateway provider: ...`).
  >
  > Khi cần dùng, `getGateway` tra cứu trực tiếp trong `Map` với độ phức tạp `O(1)`; thiếu cổng thì ném `BadRequestException` với thông báo `Unsupported payment provider: ...`. Nhờ vậy Factory không phải ôm hộ `ConfigService`, `HttpService` hay `Logger` của từng cổng.
- **Nhịp dựng:** Dừng `1.5s`, chuyển Slide 13.

---

### Scene 13 — Bước 3: `PaymentModule` & NestJS DI (`13:50 – 15:00`) · Slide 13
- **Hình ảnh / Cue & B-roll:**
  - `#13:s13_list` → `#13:s13_token` → `#13:s13_rule`
  - *B-roll IDE (4s):* mở `src/payment/payment.module.ts` (chỉ thêm `controllers: [PaymentController]`, `OrderRepository`, `exports: [PaymentService]`).
- **Lời thoại:**
  > Đây là chỗ thấy rõ nhất sức mạnh của NestJS DI. Em gom danh sách các class cổng thanh toán vào một mảng `GATEWAY_PROVIDERS`, rồi khai báo Custom Provider bằng `Symbol` token `PAYMENT_GATEWAYS`.
  >
  > NestJS tự khởi tạo từng Gateway kèm dependency riêng của nó, gom thành mảng qua `useFactory` rồi đẩy vào Factory. Không `switch/case`, không `new Gateway` thủ công trong Factory.
- **Nhịp dựng:** Dừng `1.5s` trước phần cao trào Before / After.

---

### Scene 14 — `PaymentService` giảm ~60% LOC, 0 switch-case (`15:00 – 16:40`) · Slide 14
- **Hình ảnh / Cue:**
  - `#14:s14_before` *(dừng hẳn 2s!)* → `#14:s14_after_gw` → `#14:s14_after_wh` → `#14:s14_idem` → `#14:s14_pay`
- **Lời thoại:**
  > Đặt hai bản cạnh nhau: `PaymentService` giảm từ **148 dòng** xuống còn **59 dòng** — giảm hơn **60%**, sạch bóng `switch/case`. *(nghỉ 2.0s cho người xem tự nhìn so sánh)*
  >
  > Ở `createPayment`, em chỉ tìm đơn, lấy đúng gateway từ Factory và ủy quyền tạo link thanh toán.
  >
  > Còn `handleWebhook` giờ đọc như một đoạn nghiệp vụ thuần: lấy gateway chuẩn hóa payload, thất bại thì dừng, không thấy đơn thì báo `NotFound`. Nếu đơn đã `PAID` thì bỏ qua để đảm bảo **idempotency** khi đối tác retry — lưu ý lên production cần **atomic DB update** (`WHERE status = 'PENDING'`) hoặc **unique constraint** trên `transactionId` để chống race condition khi 2 webhook đến cùng lúc. Cuối cùng, lệch tiền thì báo `Amount mismatch`, khớp hết mới `markAsPaid`.
- **Nhịp dựng:** Chú thích góc nhỏ: *"Khung rút gọn minh họa — file đầy đủ ở `02-after:src/payment/payment.service.ts`"*.

---

### Scene 15 — Demo thực tế 1: Thêm ZaloPay — 0 dòng sửa lõi (`16:40 – 18:35`) · Slide 15
- **Hình ảnh / Cue & B-roll IDE (QUAN TRỌNG — quay màn hình thật!):**
  - `#15:s15_steps`
  - **Cắt sang IDE + Terminal (branch `02-after`):**
    1. Thêm `ZALOPAY = 'ZALOPAY',` vào `src/payment/contracts/payment-gateway.interface.ts`.
    2. Copy `demo-snippets/zalopay.gateway.ts` (42 dòng) → `src/payment/gateways/zalopay.gateway.ts`.
    3. Import & thêm `ZaloPayGateway,` vào `GATEWAY_PROVIDERS` trong `src/payment/payment.module.ts`.
    4. Chạy `git add -N . && git diff --stat` và zoom vào output 3 file (`+1`, `42`, `+2`).
    5. Chạy `git diff src/payment/payment.service.ts src/payment/payment-gateway.factory.ts` → màn hình trống!
  - Cắt lại Slide 15: `#15:s15_diff` → `#15:s15_zero` → `#15:s15_ocp`
- **Lời thoại:**
  > Giờ em kiểm chứng trực tiếp trên nhánh `02-after`. Giả sử PM vừa giao thêm ZaloPay — em làm đúng 3 bước: thêm `ZALOPAY` vào enum `PaymentProvider`, copy file `demo-snippets/zalopay.gateway.ts` vào thư mục `gateways`, rồi import và đăng ký `ZaloPayGateway` trong `payment.module.ts`.
  >
  > Chạy `git add -N . && git diff --stat` để Git hiện cả file mới. Chỉ đúng 3 file thay đổi: `+1` dòng enum, 1 file gateway mới **42 dòng**, và `+2` dòng trong module. Còn **`PaymentService`** và **`PaymentGatewayFactory`** giữ nguyên **0 dòng thay đổi**.
  >
  > Nếu anh chị thắc mắc sao vẫn phải sửa enum và module: đó là **Composition Root** — nơi khai báo cấu hình. Phần nghiệp vụ lõi và điều phối hoàn toàn đóng với sửa đổi, đúng tinh thần Open/Closed thực tế.
- **Nhịp dựng:** Phóng to 130% ở terminal khi hiện output `git diff --stat`. Giữ frame 2s để người xem đọc kỹ. *(Nhớ `git checkout . && rm src/payment/gateways/zalopay.gateway.ts` sau khi quay xong!)*

---

### Scene 16 — Demo thực tế 2: Unit Test Vitest cô lập `<5ms/test` (`18:35 – 20:10`) · Slide 16
- **Hình ảnh / Cue & B-roll IDE:**
  - `#16:s16_fake` → `#16:s16_wire` → `#16:s16_assert`
  - **Cắt sang Terminal:** chạy `./node_modules/.bin/vitest run` *(hoặc `pnpm test` nếu đã `pnpm install` đồng bộ `pnpm-workspace.yaml`)* → zoom vào kết quả `3 passed (3)` / `11 passed (11)` (`payment.service.spec.ts` 6 tests ~`8–15ms`).
  - Cắt lại Slide 16: `#16:s16_note`.
- **Lời thoại:**
  > Tiếp theo là kiểm chứng bằng unit test. Nhờ đảo chiều phụ thuộc, em chỉ cần tạo một `fakeGateway` giả lập webhook lệch tiền `50.000đ` cho đơn `100.000đ`, truyền thẳng vào `PaymentGatewayFactory`, khởi tạo `PaymentService`, rồi khẳng định `handleWebhook` ném đúng `BadRequestException('Amount mismatch')`.
  >
  > Không cần file `.env`, không gọi mạng, không mock Stripe SDK. Toàn bộ 3 file, 11 test case đều pass xanh — riêng mỗi test case chỉ tốn **vài mili-giây (`<5ms/test`)** *(cả file `payment.service.spec.ts` có 6 test chạy ~8–15ms, chưa tính ~500ms khởi động Vitest)*.
- **Nhịp dựng:** Highlight khung xanh `11 passed (11)` trên terminal trong 1.5s.

---

### Scene 17 — TypeScript/NestJS khác Java cổ điển ra sao? (`20:10 – 21:10`) · Slide 17
- **Hình ảnh / Cue:**
  - `#17:s17_types` → `#17:s17_small` → `#17:s17_adapter`
- **Lời thoại:**
  > Một lưu ý nhanh khi anh chị đọc *Head First Design Patterns* hay *Refactoring.guru*: đa số ví dụ kinh điển viết cho Java. Sang TypeScript và NestJS, hãy giữ ý đồ — đừng chép nguyên sơ đồ class.
  >
  > Dùng 1 `interface` nhẹ thay cây abstract class dài, dùng DI Container + `Symbol` Token thay vì tự `new`. Nếu bài toán nhỏ, chỉ vài dòng format ngày hay tính giảm giá, đừng đẻ 3 class + Factory — một object `Record<Key, Fn>` đã là Strategy Pattern rất gọn. Và với Adapter, có thể gộp thẳng vào 1 class Gateway thay vì tách 2 tầng class bọc nhau.
- **Nhịp dựng:** Dừng `1.2s`, chuyển Slide 18.

---

### Scene 18 — Trade-offs: Khi nào KHÔNG nên dùng? (`21:10 – 22:25`) · Slide 18
- **Hình ảnh / Cue:**
  - `#18:s18_cost` → `#18:s18_rule` → `#18:s18_quote`
- **Lời thoại:**
  > Trước khi kết thúc, em xin nói thật về mặt trái vì kiến trúc nào cũng có giá. Thư mục `src/payment` tăng **gần gấp 3×** số file code (từ 3 lên 8 file, chưa kể 3 file test); riêng 1 file `PaymentService` tách thành 6 file logic. Với người mới, bấm `Cmd+Click` vào `createPayment` sẽ nhảy tới `interface` thay vì đoạn code đang chạy.
  >
  > Nên quy tắc thực dụng là **Rule of Three**: lần 1 viết thẳng, lần 2 tạm chấp nhận, từ **3 biến thể thực sự** trở lên (như lúc thêm Stripe ở Sprint 8) mới tách. Nếu sản phẩm chỉ gắn chết với 1 cổng cố định, cứ viết đơn giản nhất có thể. *(nghỉ 1.8s)*
  >
  > *"Code dễ đọc và dễ xóa luôn đáng giá hơn code nhồi nhiều Design Pattern."*
- **Nhịp dựng:** Dừng `2.0s` sau câu trích dẫn, bật nhạc nền nhẹ `-24 dB` dẫn vào Outro.

---

### Scene 19 — Recap 3 điều mang về & Thảo luận nội bộ (`22:25 – 23:30`) · Slide 19
- **Hình ảnh / Cue:**
  - `#19:s19_title` → `#19:s19_qa` → `#19:s19_meta`
  - *End card (5s cuối):* hiện tên nhánh `01-before → 02-after` + nhắc để lại câu hỏi ở thread nội bộ.
- **Lời thoại:**
  > Trước khi khép lại, em xin chốt lại đúng 3 điều mang về:
  > 1. **Đau thật mới tách** — tránh abstraction sớm, áp dụng *Rule of Three*.
  > 2. **Dùng vừa đủ** — Strategy tách cổng, Adapter dịch dữ liệu, NestJS DI lắp ghép.
  > 3. **Tách nghiệp vụ khỏi SDK** — test tiền nhanh, độc lập và an toàn.
  >
  > Cảm ơn anh chị và mọi người đã xem hết video của em và Khang hôm nay. Nếu trong dự án team đang làm có case tương tự, mọi người để lại bình luận ngay trong thread nội bộ nhé — hai câu gợi mở để cùng bàn: *(1)* có 2 cổng nhưng khác hẳn nghiệp vụ hoàn tiền thì có nên tách sớm không? Và *(2)* verify chữ ký webhook nên đặt trong Guard hay ngay đầu hàm `parseWebhook`?
  >
  > Source code 2 nhánh `01-before`, `02-after` và bộ slide em đính kèm ngay bên dưới. Hẹn gặp lại mọi người ở buổi chia sẻ tiếp theo!
- **Nhịp dựng:** Fade out nhạc + hình trong `1.5s`.

---

## Checklist trước khi bấm quay (B-roll IDE)

- [ ] Mở sẵn `slides/index.html` ở chế độ toàn màn hình (`F`), bật Spotlight (`H`), chọn tắt/bật `CC (C)` tùy việc có gắn `.srt` ngoài hay không.
- [ ] Font terminal & VS Code đủ lớn (zoom `125–140%`), ẩn thông báo Slack/OS (`Do Not Disturb`).
- [ ] Chuẩn bị 2 terminal tab: tab 1 ở `01-before` (để quay cảnh lỗi thiếu `.env` ở Cold Open), tab 2 ở `02-after` (để quay Demo ZaloPay & Vitest).
- [ ] Lưu ý nếu `pnpm test` trên `02-after` hỏi cài lại `node_modules` (do khác `pnpm-workspace.yaml` với `01-before`): chạy `pnpm install` 1 lần trước khi quay, hoặc chạy `./node_modules/.bin/vitest run`.
- [ ] Xóa file demo tạm sau khi quay xong ZaloPay: `git checkout . && rm -f src/payment/gateways/zalopay.gateway.ts`.

---

## Metadata gợi ý khi đăng lên kênh nội bộ (Drive / Loom / YouTube unlisted)

- **Tiêu đề:** `[Tech Seminar] Từ Code Smell đến Design Pattern trong NestJS — Refactor Payment Gateway (148 → 59 LOC)`
- **Chữ trên Thumbnail:** `148 → 59 LOC` · `0 SWITCH-CASE` · `NestJS 12`
- **Mô tả ngắn:**
  > Video chia sẻ nội bộ của Thái Linh & Khang: đi từ một `PaymentService` thực tế (VNPay, MoMo, Stripe) dài 148 dòng dính 3 mùi code SOLID, refactor từng bước bằng Strategy + Adapter + Factory + NestJS DI xuống còn 59 dòng, kèm live demo thêm ZaloPay (0 dòng sửa lõi) và Unit Test Vitest `<5ms/test`.
  >
  > Source code & slides: branch `01-before` → `02-after` (`NestJS 12 · TypeScript 6 · Vitest`).
  > *(Dán khối Chapters ở đầu file vào bên dưới mô tả.)*
- **Tags nội bộ:** `nestjs`, `typescript`, `design-patterns`, `solid`, `strategy`, `adapter`, `dependency-injection`, `vitest`, `payment-gateway`, `tech-seminar`
