import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import {
  CreatePaymentInput,
  CreatePaymentResult,
  NormalizedWebhookResult,
  PaymentGatewayStrategy,
  PaymentProvider,
} from '../contracts/payment-gateway.interface';

@Injectable()
export class StripeGateway implements PaymentGatewayStrategy {
  readonly provider = PaymentProvider.STRIPE;
  private readonly stripe: Stripe;

  constructor(private readonly config: ConfigService) {
    this.stripe = new Stripe(
      this.config.get<string>('STRIPE_SECRET_KEY') || 'sk_test_placeholder',
    );
  }

  async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
    const session = await this.stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'vnd',
            product_data: { name: `Order #${input.orderId}` },
            unit_amount: input.amount,
          },
          quantity: 1,
        },
      ],
      metadata: { orderId: input.orderId },
      success_url:
        this.config.get<string>('STRIPE_SUCCESS_URL') || 'http://localhost:3000/success',
      cancel_url:
        this.config.get<string>('STRIPE_CANCEL_URL') || 'http://localhost:3000/cancel',
    });

    return { paymentUrl: session.url! };
  }

  parseWebhook(raw: Record<string, unknown>): NormalizedWebhookResult {
    const data = raw.data as { object?: Record<string, unknown> } | undefined;
    const session = data?.object ?? {};
    const metadata = session.metadata as { orderId?: unknown } | undefined;
    return {
      isSuccess: raw.type === 'checkout.session.completed',
      orderId: String(metadata?.orderId ?? ''),
      amount: Number(session.amount_total ?? 0),
      transactionId: String(session.payment_intent ?? ''),
    };
  }
}
