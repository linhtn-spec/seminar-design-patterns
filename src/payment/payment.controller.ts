import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OrderRepository } from '../orders/order.repository';
import { PaymentProvider } from './contracts/payment-gateway.interface';
import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentController {
  constructor(
    private readonly paymentService: PaymentService,
    private readonly orderRepo: OrderRepository,
  ) {}

  @Get('orders')
  listOrders() {
    return this.orderRepo.findAll();
  }

  @Post('create')
  createPayment(@Body() body: { orderId: string; provider: PaymentProvider }) {
    return this.paymentService.createPayment(body.orderId, body.provider);
  }

  @Post('webhook/:provider')
  handleWebhook(
    @Param('provider') provider: string,
    @Body() payload: Record<string, unknown>,
  ) {
    return this.paymentService.handleWebhook(
      provider.toUpperCase() as PaymentProvider,
      payload,
    );
  }
}
