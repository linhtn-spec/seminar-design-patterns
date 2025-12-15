import { Injectable } from '@nestjs/common';

export interface OrderEntity {
  id: string;
  amount: number;
  status: 'PENDING' | 'PAID' | 'CANCELLED';
  transactionId?: string;
}

@Injectable()
export class OrderRepository {
  // Dùng Map in-memory để chạy demo nhanh tại buổi seminar mà không cần dựng DB
  private readonly orders = new Map<string, OrderEntity>([
    ['order-1', { id: 'order-1', amount: 100_000, status: 'PENDING' }],
    ['order-2', { id: 'order-2', amount: 250_000, status: 'PENDING' }],
  ]);

  async findAll(): Promise<OrderEntity[]> {
    return Array.from(this.orders.values());
  }

  async findById(orderId: string): Promise<OrderEntity | null> {
    return this.orders.get(orderId) ?? null;
  }

  async markAsPaid(orderId: string, transactionId: string): Promise<void> {
    const order = this.orders.get(orderId);
    if (order) {
      order.status = 'PAID';
      order.transactionId = transactionId;
    }
  }
}
