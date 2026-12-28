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
export class MomoGateway implements PaymentGatewayStrategy {
  readonly provider = PaymentProvider.MOMO;

  constructor(private readonly config: ConfigService) {}

  async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
    const partnerCode = this.config.get<string>('MOMO_PARTNER_CODE') || 'MOMO_DEMO';
    const secret = this.config.get<string>('MOMO_SECRET_KEY') || 'demo_momo_secret';
    const rawSign = `amount=${input.amount}&orderId=${input.orderId}&partnerCode=${partnerCode}`;
    const signature = crypto
      .createHmac('sha256', secret)
      .update(rawSign)
      .digest('hex');

    const res = await fetch('https://test-payment.momo.vn/v2/gateway/api/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        partnerCode,
        orderId: input.orderId,
        amount: input.amount,
        signature,
      }),
    });
    const data = (await res.json()) as { payUrl: string };
    return { paymentUrl: data.payUrl };
  }

  parseWebhook(raw: Record<string, unknown>): NormalizedWebhookResult {
    return {
      isSuccess: raw.resultCode === 0,
      orderId: String(raw.orderId ?? ''),
      amount: Number(raw.amount ?? 0),
      transactionId: String(raw.transId ?? ''),
    };
  }
}
