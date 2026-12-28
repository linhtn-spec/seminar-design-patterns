import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderRepository } from '../orders/order.repository';
import {
  CreatePaymentResult,
  PaymentProvider,
} from './contracts/payment-gateway.interface';
import { PaymentGatewayFactory } from './payment-gateway.factory';

@Injectable()
export class PaymentService {
  constructor(
    private readonly gatewayFactory: PaymentGatewayFactory,
    private readonly orderRepo: OrderRepository,
  ) {}

  async createPayment(
    orderId: string,
    provider: PaymentProvider,
  ): Promise<CreatePaymentResult> {
    const order = await this.orderRepo.findById(orderId);
    if (!order || order.status !== 'PENDING') {
      throw new BadRequestException('Invalid order');
    }

    const gateway = this.gatewayFactory.getGateway(provider);
    return gateway.createPayment({ orderId: order.id, amount: order.amount });
  }

  async handleWebhook(
    provider: PaymentProvider,
    rawPayload: Record<string, unknown>,
  ): Promise<{ ok: boolean }> {
    const gateway = this.gatewayFactory.getGateway(provider);
    const result = gateway.parseWebhook(rawPayload);

    if (!result.isSuccess) {
      return { ok: false };
    }

    // Nghiệp vụ đối soát & Idempotency giờ nằm duy nhất một chỗ cho mọi cổng
    const order = await this.orderRepo.findById(result.orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    if (order.status === 'PAID') {
      return { ok: true }; // Idempotent: bỏ qua webhook retry từ đối tác
    }
    if (order.amount !== result.amount) {
      throw new BadRequestException('Amount mismatch');
    }

    await this.orderRepo.markAsPaid(order.id, result.transactionId);
    return { ok: true };
  }
}
