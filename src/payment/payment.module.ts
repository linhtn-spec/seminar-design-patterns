import { Module } from '@nestjs/common';
import { OrderRepository } from '../orders/order.repository';
import {
  PAYMENT_GATEWAYS,
  PaymentGatewayStrategy,
} from './contracts/payment-gateway.interface';
import { MomoGateway } from './gateways/momo.gateway';
import { StripeGateway } from './gateways/stripe.gateway';
import { VnpayGateway } from './gateways/vnpay.gateway';
import { PaymentController } from './payment.controller';
import { PaymentGatewayFactory } from './payment-gateway.factory';
import { PaymentService } from './payment.service';

// Khi thêm cổng mới (VD: ZaloPayGateway), chỉ cần đăng ký thêm 1 dòng tại đây
const GATEWAY_PROVIDERS = [
  VnpayGateway,
  MomoGateway,
  StripeGateway,
];

@Module({
  controllers: [PaymentController],
  providers: [
    OrderRepository,
    ...GATEWAY_PROVIDERS,
    {
      provide: PAYMENT_GATEWAYS,
      useFactory: (...gateways: PaymentGatewayStrategy[]) => gateways,
      inject: GATEWAY_PROVIDERS,
    },
    PaymentGatewayFactory,
    PaymentService,
  ],
  exports: [PaymentService],
})
export class PaymentModule {}
