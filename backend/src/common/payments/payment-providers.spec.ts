import { createHash } from 'node:crypto';
import axios from 'axios';

import { ConfigService } from '@nestjs/config';

import { OnePaymentProvider, signOnePayment } from './providers/onepayment.provider';
import { PaymentProvidersService } from './payment-providers.service';
import { AvansProvider } from './providers/avans.provider';
import { WataProvider } from './providers/wata.provider';

jest.mock('axios', () => {
    const actual = jest.requireActual('axios');
    return { __esModule: true, ...actual, default: { ...actual.default, post: jest.fn() } };
});

const post = axios.post as jest.Mock;
const config = (env: Record<string, boolean | string | undefined>) =>
    ({ get: (key: string) => env[key] }) as unknown as ConfigService;

const order = {
    amount: 499,
    currency: 'RUB',
    orderId: '123_abc_3m_1700000000000',
    customerId: 'abc',
    successRedirectUrl: 'https://example.com/ok',
    failRedirectUrl: 'http://example.com/fail',
};

beforeEach(() => post.mockReset());

describe('signOnePayment', () => {
    it('matches the documented example string', () => {
        const params = {
            user_id: 'payer_42',
            amount: '50',
            project_id: '5678',
            description: 'test_payment',
            partner_id: '1234',
            sign: 'ignored',
        };
        const expected = createHash('md5')
            .update(
                'init_formamount=50&description=test_payment&partner_id=1234&project_id=5678&user_id=payer_42secret',
            )
            .digest('hex');
        expect(signOnePayment(params, 'secret', 'init_form')).toBe(expected);
    });
});

describe('OnePaymentProvider', () => {
    const env = {
        ONEPAYMENT_PARTNER_ID: '1',
        ONEPAYMENT_PROJECT_ID: '2',
        ONEPAYMENT_API_KEY: 'key',
        ONEPAYMENT_SHOP_URL: 'example.com',
    };

    it('is disabled unless fully configured', () => {
        expect(new OnePaymentProvider(config({ ...env, ONEPAYMENT_SHOP_URL: '' })).isEnabled).toBe(
            false,
        );
        expect(new OnePaymentProvider(config(env)).isEnabled).toBe(true);
    });

    it('posts a signed init_form request and returns the form url', async () => {
        post.mockResolvedValue({ data: { url: 'https://merchant.1payment.com/x' } });
        const result = await new OnePaymentProvider(config(env)).createOrder(order);

        expect(result).toEqual({ url: 'https://merchant.1payment.com/x' });
        const [url, body] = post.mock.calls[0] as [string, URLSearchParams];
        expect(url).toBe('https://api.1payment.com/init_form');
        const params = Object.fromEntries(body.entries());
        expect(params).toMatchObject({
            amount: '499.00',
            user_data: order.orderId,
            user_id: 'abc',
            failure_url: order.failRedirectUrl,
        });
        expect(params.sign).toBe(signOnePayment(params, 'key', 'init_form'));
    });

    it('requests a recurring token when ONEPAYMENT_RECURRING is on', async () => {
        post.mockResolvedValue({ data: { url: 'https://merchant.1payment.com/x' } });
        await new OnePaymentProvider(config({ ...env, ONEPAYMENT_RECURRING: true })).createOrder(
            order,
        );
        const params = Object.fromEntries((post.mock.calls[0][1] as URLSearchParams).entries());
        expect(params.subscribe).toBe('1');
        expect(params.sign).toBe(signOnePayment(params, 'key', 'init_form'));
    });

    it('returns null on an API error body', async () => {
        post.mockResolvedValue({ data: { error_code: 2 } });
        expect(await new OnePaymentProvider(config(env)).createOrder(order)).toBeNull();
    });
});

describe('AvansProvider', () => {
    it('creates a payment link in kopecks with https-only redirects', async () => {
        post.mockResolvedValue({ data: { id: 'lnk_1', url: 'https://pay.avans.pro/l/1' } });
        const provider = new AvansProvider(
            config({ AVANS_API_KEY: 'sk_test_1', AVANS_METHODS: 'sbp, card, bogus' }),
        );
        const result = await provider.createOrder(order);

        expect(result).toEqual({ url: 'https://pay.avans.pro/l/1', externalId: 'lnk_1' });
        const [url, body, options] = post.mock.calls[0];
        expect(url).toBe('https://api.avans.pro/v1/links');
        expect(body).toMatchObject({
            amount: 49900,
            reference: order.orderId,
            methods: ['sbp', 'card'],
            success_url: order.successRedirectUrl,
        });
        expect(body.fail_url).toBeUndefined();
        expect(options.headers.Authorization).toBe('Bearer sk_test_1');
        expect(options.headers['Idempotency-Key']).toBe(order.orderId);
    });

    it('skips non-RUB orders', async () => {
        const provider = new AvansProvider(config({ AVANS_API_KEY: 'sk_test_1' }));
        expect(await provider.createOrder({ ...order, currency: 'USD' })).toBeNull();
        expect(post).not.toHaveBeenCalled();
    });
});

describe('PaymentProvidersService', () => {
    it('lists only configured providers', () => {
        const service = new PaymentProvidersService([
            new WataProvider(config({})),
            new AvansProvider(config({ AVANS_API_KEY: 'sk' })),
        ]);
        expect(service.enabled.map((provider) => provider.name)).toEqual(['avans']);
        expect(service.hasAny).toBe(true);
    });
});
