import { BadRequestException, NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OrderRepository } from '../orders/order.repository';
import {
  PaymentGatewayStrategy,
  PaymentProvider,
} from './contracts/payment-gateway.interface';
import { PaymentGatewayFactory } from './payment-gateway.factory';
import { PaymentService } from './payment.service';

describe('PaymentService (Refactored)', () => {
  let orderRepo: OrderRepository;

  beforeEach(() => {
    orderRepo = new OrderRepository();
  });

  it('delegates createPayment to the selected gateway strategy', async () => {
    const fakeGateway: PaymentGatewayStrategy = {
      provider: PaymentProvider.VNPAY,
      createPayment: vi.fn().mockResolvedValue({
        paymentUrl: 'https://sandbox.vnpayment.vn/mock-url',
      }),
      parseWebhook: vi.fn(),
    };

    const factory = new PaymentGatewayFactory([fakeGateway]);
    const service = new PaymentService(factory, orderRepo);

    const res = await service.createPayment('order-1', PaymentProvider.VNPAY);

    expect(res.paymentUrl).toBe('https://sandbox.vnpayment.vn/mock-url');
    expect(fakeGateway.createPayment).toHaveBeenCalledWith({
      orderId: 'order-1',
      amount: 100_000,
    });
  });

  it('marks order as PAID when webhook succeeds and amount matches', async () => {
    const fakeGateway: PaymentGatewayStrategy = {
      provider: PaymentProvider.MOMO,
      createPayment: vi.fn(),
      parseWebhook: vi.fn().mockReturnValue({
        isSuccess: true,
        orderId: 'order-1',
        amount: 100_000,
        transactionId: 'momo-tx-001',
      }),
    };

    const factory = new PaymentGatewayFactory([fakeGateway]);
    const service = new PaymentService(factory, orderRepo);

    const result = await service.handleWebhook(PaymentProvider.MOMO, {});

    expect(result).toEqual({ ok: true });
    const updatedOrder = await orderRepo.findById('order-1');
    expect(updatedOrder?.status).toBe('PAID');
    expect(updatedOrder?.transactionId).toBe('momo-tx-001');
  });

  it('throws BadRequestException when webhook amount mismatches order amount', async () => {
    const fakeGateway: PaymentGatewayStrategy = {
      provider: PaymentProvider.VNPAY,
      createPayment: vi.fn(),
      parseWebhook: vi.fn().mockReturnValue({
        isSuccess: true,
        orderId: 'order-1',
        amount: 50_000, // Giả lập gian lận: đơn gốc 100_000đ
        transactionId: 'tx-fraud',
      }),
    };

    const factory = new PaymentGatewayFactory([fakeGateway]);
    const service = new PaymentService(factory, orderRepo);

    await expect(
      service.handleWebhook(PaymentProvider.VNPAY, {}),
    ).rejects.toThrow(new BadRequestException('Amount mismatch'));

    const order = await orderRepo.findById('order-1');
    expect(order?.status).toBe('PENDING');
  });

  it('throws NotFoundException when webhook references a non-existent order', async () => {
    const fakeGateway: PaymentGatewayStrategy = {
      provider: PaymentProvider.VNPAY,
      createPayment: vi.fn(),
      parseWebhook: vi.fn().mockReturnValue({
        isSuccess: true,
        orderId: 'order-999',
        amount: 100_000,
        transactionId: 'tx-unknown',
      }),
    };

    const factory = new PaymentGatewayFactory([fakeGateway]);
    const service = new PaymentService(factory, orderRepo);

    await expect(
      service.handleWebhook(PaymentProvider.VNPAY, {}),
    ).rejects.toThrow(new NotFoundException('Order not found'));
  });

  it('is idempotent when receiving duplicate webhook for an already PAID order', async () => {
    const markAsPaidSpy = vi.spyOn(orderRepo, 'markAsPaid');
    const fakeGateway: PaymentGatewayStrategy = {
      provider: PaymentProvider.MOMO,
      createPayment: vi.fn(),
      parseWebhook: vi.fn().mockReturnValue({
        isSuccess: true,
        orderId: 'order-1',
        amount: 100_000,
        transactionId: 'momo-tx-001',
      }),
    };

    const factory = new PaymentGatewayFactory([fakeGateway]);
    const service = new PaymentService(factory, orderRepo);

    const first = await service.handleWebhook(PaymentProvider.MOMO, {});
    const second = await service.handleWebhook(PaymentProvider.MOMO, {});

    expect(first).toEqual({ ok: true });
    expect(second).toEqual({ ok: true });
    expect(markAsPaidSpy).toHaveBeenCalledTimes(1);
  });

  it('returns { ok: false } without updating order when webhook failed', async () => {
    const fakeGateway: PaymentGatewayStrategy = {
      provider: PaymentProvider.STRIPE,
      createPayment: vi.fn(),
      parseWebhook: vi.fn().mockReturnValue({
        isSuccess: false,
        orderId: 'order-1',
        amount: 100_000,
        transactionId: 'tx-fail',
      }),
    };

    const factory = new PaymentGatewayFactory([fakeGateway]);
    const service = new PaymentService(factory, orderRepo);

    const res = await service.handleWebhook(PaymentProvider.STRIPE, {});

    expect(res).toEqual({ ok: false });
    const order = await orderRepo.findById('order-1');
    expect(order?.status).toBe('PENDING');
  });
});
