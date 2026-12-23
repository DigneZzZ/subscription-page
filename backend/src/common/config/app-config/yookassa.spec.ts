import { configSchema } from './config.schema';

const issues = (extra: Record<string, string>) =>
    configSchema
        .safeParse({
            REMNAWAVE_PANEL_URL: 'https://panel.example.test',
            REMNAWAVE_API_TOKEN: 'test-token',
            INTERNAL_JWT_SECRET: 'test-secret',
            ...extra,
        })
        .error?.issues.map((issue) => issue.path[0]) ?? [];

const valid = {
    YOOKASSA_SHOP_ID: '1',
    YOOKASSA_SECRET_KEY: 'test_key',
    YOOKASSA_RETURN_URL: 'https://example.com',
    TARIFF_1M: '100',
};

describe('YOOKASSA_*', () => {
    it('accepts empty and complete configs', () => {
        const empty = Object.fromEntries(
            ['SHOP_ID', 'SECRET_KEY', 'RETURN_URL', 'METHOD', 'VAT_CODE', 'RECEIPT_EMAIL'].map(
                (key) => [`YOOKASSA_${key}`, ''],
            ),
        );
        expect(issues(empty)).toEqual([]);
        expect(issues(valid)).toEqual([]);
        const { YOOKASSA_RETURN_URL: url, ...rest } = valid;
        expect(issues({ ...rest, PAYMENT_SUCCESS_URL: url })).toEqual([]);
    });

    it.each([
        ['YOOKASSA_SECRET_KEY', { YOOKASSA_SECRET_KEY: '' }],
        ['YOOKASSA_SHOP_ID', { YOOKASSA_SHOP_ID: '' }],
        ['YOOKASSA_RETURN_URL', { YOOKASSA_RETURN_URL: '' }],
        ['YOOKASSA_RECEIPT_EMAIL', { YOOKASSA_VAT_CODE: '1' }],
        ['YOOKASSA_VAT_CODE', { YOOKASSA_VAT_CODE: '13', YOOKASSA_RECEIPT_EMAIL: 'a@b.co' }],
        ['YOOKASSA_METHOD', { YOOKASSA_METHOD: 'bitcoin' }],
        ['TARIFF_1M', { TARIFF_1M: '' }],
    ])('reports %s', (path, extra) => {
        expect(issues({ ...valid, ...extra })).toEqual([path]);
    });
});
