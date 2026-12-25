# Design Patterns trong NestJS — Payment Gateway Refactoring Seminar

**Người trình bày:** Vương An Khang  
**Người thực hiện:** Vương An Khang, Thái Ngọc Linh  
**Chủ đề:** Từ Code Smell đến Design Pattern trong NestJS (SOLID · Strategy · Adapter · Factory · NestJS DI)

## Cấu trúc Git Branch

| Branch | Nội dung |
| :--- | :--- |
| `01-before` | `PaymentService` bản gốc với 2 khối `switch/case` (VNPay, MoMo, Stripe), khởi tạo cứng `new Stripe()` dùng `getOrThrow()` và copy-paste logic đối soát đơn hàng. |
| `02-after` *(mặc định)* | Bản sau refactor áp dụng Strategy + Adapter + Factory + NestJS DI (`PAYMENT_GATEWAYS` Symbol token), có guard `NotFoundException`, Idempotency chống trùng webhook, fail-fast chống trùng provider, bộ Unit Test Vitest và file demo ZaloPay. |

```bash
# Kiểm tra branch & xem diff trước/sau
git branch -a
git diff 01-before..02-after -- src/payment

# Chuyển nhanh giữa 2 trạng thái khi thuyết trình
git checkout 01-before
git checkout 02-after
```

## Slide & Kịch bản thuyết trình

* **`slides/index.html`**: Bộ 14 slide web tối giản chạy offline trên trình duyệt. Nhấn `S` để mở lời thoại kèm đồng hồ bấm giờ (click đồng hồ để reset `00:00`), `O` để xem tổng quan, `F` để phóng toàn màn hình; tự lưu vị trí slide qua URL hash (`#1`–`#14`).
* **`slides/nestjs-payment-patterns-seminar.pptx`**: Bản PowerPoint 14 slide (16:9) cùng thiết kế và đầy đủ Speaker Notes ở từng slide.
* **`SPEAKER_SCRIPT.md`**: Toàn văn lời thoại chi tiết theo từng slide để đọc nhanh trên VS Code hoặc in ra chuẩn bị trước giờ lên sóng.

## Cài đặt & Chạy Demo

> **Yêu cầu môi trường:** Node.js `>= 22.12` (NestJS `12.6.3` · `@nestjs/cli` `12.0.15` · TypeScript `6` · Vitest).

```bash
pnpm install
git checkout 02-after
pnpm build
pnpm test
```

### Live Demo Slide 11 (Thêm ZaloPay không đụng vào `PaymentService`)
1. Thêm `ZALOPAY = 'ZALOPAY'` vào enum `PaymentProvider` trong `src/payment/contracts/payment-gateway.interface.ts`.
2. Copy `demo-snippets/zalopay.gateway.ts` vào `src/payment/gateways/zalopay.gateway.ts`.
3. Đăng ký `ZaloPayGateway` vào mảng `GATEWAY_PROVIDERS` trong `src/payment/payment.module.ts`.
4. Chạy `git add -N . && git diff --stat` và `git diff src/payment/payment.service.ts` → **0 dòng thay đổi** ở `PaymentService` và `PaymentGatewayFactory`.
