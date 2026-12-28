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
export class VnpayGateway implements PaymentGatewayStrategy {
  readonly provider = PaymentProvider.VNPAY;

  constructor(private readonly config: ConfigService) {}

  async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
    const secret = this.config.get<string>('VNPAY_HASH_SECRET') || 'demo_secret';
    const params = new URLSearchParams({
      vnp_TmnCode: this.config.get<string>('VNPAY_TMN_CODE') || 'DEMO_TMN',
      vnp_Amount: String(input.amount * 100), // Quy ước riêng của VNPay được giữ gọn trong file này
      vnp_TxnRef: input.orderId,
      vnp_ReturnUrl:
        this.config.get<string>('VNPAY_RETURN_URL') || 'http://localhost:3000/return',
    });

    const sign = crypto
      .createHmac('sha512', secret)
      .update(params.toString())
      .digest('hex');
    params.append('vnp_SecureHash', sign);

    return {
      paymentUrl: `https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?${params.toString()}`,
    };
  }

  // Đóng vai Adapter: dịch payload thô của VNPay về chuẩn nội bộ
  parseWebhook(raw: Record<string, unknown>): NormalizedWebhookResult {
    return {
      isSuccess: raw.vnp_ResponseCode === '00',
      orderId: String(raw.vnp_TxnRef ?? ''),
      amount: Number(raw.vnp_Amount ?? 0) / 100,
      transactionId: String(raw.vnp_TransactionNo ?? ''),
    };
  }
}
