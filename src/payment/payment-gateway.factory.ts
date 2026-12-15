import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import {
  PAYMENT_GATEWAYS,
  PaymentGatewayStrategy,
  PaymentProvider,
} from './contracts/payment-gateway.interface';

@Injectable()
export class PaymentGatewayFactory {
  private readonly registry = new Map<PaymentProvider, PaymentGatewayStrategy>();

  // NestJS DI tự gom tất cả Gateway vào đây — Factory không cần new, không cần switch/case
  constructor(
    @Inject(PAYMENT_GATEWAYS) gateways: PaymentGatewayStrategy[],
  ) {
    for (const gateway of gateways) {
      if (this.registry.has(gateway.provider)) {
        throw new Error(
          `Duplicate payment gateway provider: ${gateway.provider}`,
        );
      }
      this.registry.set(gateway.provider, gateway);
    }
  }

  getGateway(provider: PaymentProvider): PaymentGatewayStrategy {
    const gateway = this.registry.get(provider);
    if (!gateway) {
      throw new BadRequestException(`Unsupported payment provider: ${provider}`);
    }
    return gateway;
  }
}
