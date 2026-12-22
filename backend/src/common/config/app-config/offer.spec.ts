import { configSchema } from './config.schema';

const parse = (extra: Record<string, string>) =>
    configSchema.safeParse({
        REMNAWAVE_PANEL_URL: 'https://panel.example.test',
        REMNAWAVE_API_TOKEN: 'test-token',
        INTERNAL_JWT_SECRET: 'test-secret',
        ...extra,
    });

describe('OFFER_URL / OFFER_TEXT', () => {
    it('trims values and treats empty ones as unset', () => {
        const set = parse({ OFFER_URL: ' https://example.com/offer ', OFFER_TEXT: ' Оферта ' });
        expect(set.data).toMatchObject({
            OFFER_URL: 'https://example.com/offer',
            OFFER_TEXT: 'Оферта',
        });

        const empty = parse({ OFFER_URL: '', OFFER_TEXT: '' });
        expect(empty.success).toBe(true);
        expect(empty.data?.OFFER_URL).toBeUndefined();
    });

    it.each(['example.com/offer', 'javascript:alert(1)', 'https://'])('rejects %s', (url) => {
        expect(parse({ OFFER_URL: url }).success).toBe(false);
    });
});
