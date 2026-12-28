import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import Stripe from 'stripe';
import { OrderRepository } from '../orders/order.repository';

export type PaymentProvider = 'VNPAY' | 'MOMO' | 'STRIPE';

@Injectable()
export class PaymentService {
  // Điểm cần chỉ cho khán phòng (DIP): SDK Stripe bị khởi tạo cứng ngay trong service nghiệp vụ
  private readonly stripe: Stripe;

  constructor(
    private readonly config: ConfigService,
    private readonly orderRepo: OrderRepository,
  ) {
    this.stripe = new Stripe(
      this.config.getOrThrow<string>('STRIPE_SECRET_KEY'),
    );
  }

  async createPayment(
    orderId: string,
    provider: PaymentProvider,
  ): Promise<{ paymentUrl: string }> {
    const order = await this.orderRepo.findById(orderId);
    if (!order || order.status !== 'PENDING') {
      throw new BadRequestException('Invalid order');
    }

    // Điểm cần chỉ (SRP & OCP): Sprint 1 chỉ có VNPay thì gọn, thêm MoMo & Stripe là phình to ngay
    switch (provider) {
      case 'VNPAY': {
        const secret = this.config.get<string>('VNPAY_HASH_SECRET') || 'demo_secret';
        const params = new URLSearchParams({
          vnp_TmnCode: this.config.get<string>('VNPAY_TMN_CODE') || 'DEMO_TMN',
          vnp_Amount: String(order.amount * 100), // VNPay quy ước nhân 100
          vnp_TxnRef: order.id,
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

      case 'MOMO': {
        const partnerCode = this.config.get<string>('MOMO_PARTNER_CODE') || 'MOMO_DEMO';
        const secret = this.config.get<string>('MOMO_SECRET_KEY') || 'demo_momo_secret';
        const rawSign = `amount=${order.amount}&orderId=${order.id}&partnerCode=${partnerCode}`;
        const signature = crypto
          .createHmac('sha256', secret)
          .update(rawSign)
          .digest('hex');

        const res = await fetch('https://test-payment.momo.vn/v2/gateway/api/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            partnerCode,
            orderId: order.id,
            amount: order.amount,
            signature,
          }),
        });
        const data = (await res.json()) as { payUrl: string };
        return { paymentUrl: data.payUrl };
      }

      case 'STRIPE': {
        const session = await this.stripe.checkout.sessions.create({
          mode: 'payment',
          line_items: [
            {
              price_data: {
                currency: 'vnd',
                product_data: { name: `Order #${order.id}` },
                unit_amount: order.amount,
              },
              quantity: 1,
            },
          ],
          metadata: { orderId: order.id },
          success_url:
            this.config.get<string>('STRIPE_SUCCESS_URL') || 'http://localhost:3000/success',
          cancel_url:
            this.config.get<string>('STRIPE_CANCEL_URL') || 'http://localhost:3000/cancel',
        });
        return { paymentUrl: session.url! };
      }

      default:
        throw new BadRequestException(`Unsupported provider: ${provider}`);
    }
  }

  async handleWebhook(
    provider: PaymentProvider,
    payload: Record<string, unknown>,
  ): Promise<{ ok: boolean }> {
    // Khối switch thứ 2: nghiệp vụ đối soát tiền bị copy-paste ở cả 3 nhánh và phụ thuộc format đối tác
    switch (provider) {
      case 'VNPAY': {
        if (payload.vnp_ResponseCode !== '00') return { ok: false };
        const amount = Number(payload.vnp_Amount) / 100;
        const order = await this.orderRepo.findById(String(payload.vnp_TxnRef));
        if (!order || order.amount !== amount) {
          throw new BadRequestException('Amount mismatch');
        }
        await this.orderRepo.markAsPaid(order.id, String(payload.vnp_TransactionNo));
        return { ok: true };
      }

      case 'MOMO': {
        if (payload.resultCode !== 0) return { ok: false };
        const order = await this.orderRepo.findById(String(payload.orderId));
        if (!order || order.amount !== Number(payload.amount)) {
          throw new BadRequestException('Amount mismatch');
        }
        await this.orderRepo.markAsPaid(order.id, String(payload.transId));
        return { ok: true };
      }

      case 'STRIPE': {
        if (payload.type !== 'checkout.session.completed') return { ok: false };
        const data = payload.data as { object?: Record<string, unknown> } | undefined;
        const session = data?.object ?? {};
        const metadata = session.metadata as { orderId?: unknown } | undefined;
        const order = await this.orderRepo.findById(String(metadata?.orderId ?? ''));
        if (!order || order.amount !== Number(session.amount_total)) {
          throw new BadRequestException('Amount mismatch');
        }
        await this.orderRepo.markAsPaid(order.id, String(session.payment_intent ?? ''));
        return { ok: true };
      }

      default:
        throw new BadRequestException(`Unsupported provider: ${provider}`);
    }
  }
}
