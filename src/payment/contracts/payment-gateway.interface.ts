export enum PaymentProvider {
  VNPAY = 'VNPAY',
  MOMO = 'MOMO',
  STRIPE = 'STRIPE',
}

export interface CreatePaymentInput {
  orderId: string;
  amount: number;
}

export interface CreatePaymentResult {
  paymentUrl: string;
}

// Dữ liệu webhook sau khi đi qua Adapter — sạch dấu vết của từng đối tác
export interface NormalizedWebhookResult {
  isSuccess: boolean;
  orderId: string;
  amount: number;
  transactionId: string;
}

// Hợp đồng chung (Strategy) giữa tầng nghiệp vụ và các cổng thanh toán
export interface PaymentGatewayStrategy {
  // Mỗi gateway tự khai báo danh tính để Factory đăng ký vào Map không cần switch/case
  readonly provider: PaymentProvider;
  createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult>;
  parseWebhook(rawPayload: Record<string, unknown>): NormalizedWebhookResult;
}

// Token dùng để gom tất cả Gateway qua NestJS DI
export const PAYMENT_GATEWAYS = Symbol('PAYMENT_GATEWAYS');
