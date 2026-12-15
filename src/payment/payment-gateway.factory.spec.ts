import { BadRequestException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import {
  PaymentGatewayStrategy,
  PaymentProvider,
} from './contracts/payment-gateway.interface';
import { PaymentGatewayFactory } from './payment-gateway.factory';

describe('PaymentGatewayFactory', () => {
  const mockVnpay: PaymentGatewayStrategy = {
    provider: PaymentProvider.VNPAY,
    createPayment: vi.fn(),
    parseWebhook: vi.fn(),
  };

  it('resolves registered gateway in O(1)', () => {
    const factory = new PaymentGatewayFactory([mockVnpay]);
    expect(factory.getGateway(PaymentProvider.VNPAY)).toBe(mockVnpay);
  });

  it('throws BadRequestException for unregistered provider', () => {
    const factory = new PaymentGatewayFactory([mockVnpay]);
    expect(() => factory.getGateway(PaymentProvider.STRIPE)).toThrow(
      BadRequestException,
    );
  });

  it('throws Error when duplicate providers are registered (fail-fast)', () => {
    expect(() => new PaymentGatewayFactory([mockVnpay, mockVnpay])).toThrow(
      'Duplicate payment gateway provider: VNPAY',
    );
  });
});
