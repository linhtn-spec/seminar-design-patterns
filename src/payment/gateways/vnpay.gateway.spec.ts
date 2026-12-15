import { ConfigService } from '@nestjs/config';
import { describe, expect, it } from 'vitest';
import { VnpayGateway } from './vnpay.gateway';

describe('VnpayGateway (Adapter)', () => {
  const config = new ConfigService({
    VNPAY_TMN_CODE: 'TEST_TMN',
    VNPAY_HASH_SECRET: 'TEST_SECRET',
    VNPAY_RETURN_URL: 'http://localhost:3000/return',
  });
  const gateway = new VnpayGateway(config);

  it('normalizes successful VNPay webhook and divides vnp_Amount by 100', () => {
    const normalized = gateway.parseWebhook({
      vnp_ResponseCode: '00',
      vnp_TxnRef: 'order-1',
      vnp_Amount: '10000000', // 100,000 VND * 100
      vnp_TransactionNo: '14223344',
    });

    expect(normalized).toEqual({
      isSuccess: true,
      orderId: 'order-1',
      amount: 100_000,
      transactionId: '14223344',
    });
  });

  it('marks isSuccess false when vnp_ResponseCode is not 00', () => {
    const normalized = gateway.parseWebhook({
      vnp_ResponseCode: '24',
      vnp_TxnRef: 'order-1',
      vnp_Amount: '10000000',
      vnp_TransactionNo: '0',
    });

    expect(normalized.isSuccess).toBe(false);
  });
});
