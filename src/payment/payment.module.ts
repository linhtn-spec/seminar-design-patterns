import { Module } from '@nestjs/common';
import { OrderRepository } from '../orders/order.repository';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';

@Module({
  controllers: [PaymentController],
  providers: [OrderRepository, PaymentService],
  exports: [PaymentService],
})
export class PaymentModule {}
