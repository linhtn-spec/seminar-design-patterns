// Live Demo Slide 15 (chứng minh OCP):
// 1. Thêm ZALOPAY = 'ZALOPAY' vào enum PaymentProvider trong contracts/payment-gateway.interface.ts
// 2. Copy file này vào src/payment/gateways/zalopay.gateway.ts
// 3. Đăng ký ZaloPayGateway vào mảng GATEWAY_PROVIDERS trong payment.module.ts
// 4. Mở terminal chạy: git add -N . && git diff --stat  ->  PaymentService & PaymentGatewayFactory: 0 dòng thay đổi
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import {
  CreatePaymentInput,
  CreatePaymentResult,
  NormalizedWebhookResult,
  PaymentGatewayStrategy,
  PaymentProvider,
} from '../contracts/payment-gateway.interface';

@Injectable()
export class ZaloPayGateway implements PaymentGatewayStrategy {
  readonly provider = PaymentProvider.ZALOPAY;

  constructor(private readonly config: ConfigService) {}

  async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
    const appId = this.config.get<string>('ZALOPAY_APP_ID') || '2553';
    const key1 = this.config.get<string>('ZALOPAY_KEY1') || 'demo_zalopay_key1';
    const rawMac = `${appId}|${input.orderId}|${input.amount}`;
    const mac = crypto.createHmac('sha256', key1).update(rawMac).digest('hex');

    return {
      paymentUrl: `https://sb-openapi.zalopay.vn/v2/pay?app_id=${appId}&order=${input.orderId}&mac=${mac}`,
    };
  }

  parseWebhook(raw: Record<string, unknown>): NormalizedWebhookResult {
    return {
      isSuccess: raw.return_code === 1,
      orderId: String(raw.app_trans_id ?? ''),
      amount: Number(raw.amount ?? 0),
      transactionId: String(raw.zp_trans_id ?? ''),
    };
  }
}
