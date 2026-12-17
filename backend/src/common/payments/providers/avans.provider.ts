import axios from 'axios';

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
    ICreatePaymentOrderParams,
    IPaymentOrder,
    IPaymentProvider,
    logProviderError,
} from '../payment-provider.interface';

interface IAvansLinkResponse {
    id: string;
    url: string;
    status: string;
}

const AVANS_METHODS = new Set(['card', 'crypto', 'sbp']);

/**
 * AVANS (https://avans.pro/docs) — hosted payment link (POST /v1/links), so the buyer can
 * pick SBP / card / crypto on the AVANS page. Env: AVANS_API_KEY (sk_live_… / sk_test_…),
 * optional AVANS_METHODS (comma list of sbp,card,crypto; empty = all available).
 * Payment confirmation arrives via the project webhook configured in the AVANS cabinet
 * (`charge.succeeded`, `data.reference` = our orderId).
 */
@Injectable()
export class AvansProvider implements IPaymentProvider {
    public readonly name = 'avans';
    private readonly logger = new Logger(AvansProvider.name);
    private readonly apiKey: string | undefined;
    private readonly methods: string[] | undefined;

    constructor(configService: ConfigService) {
        this.apiKey = configService.get<string>('AVANS_API_KEY');
        const methods = (configService.get<string>('AVANS_METHODS') ?? '')
            .split(',')
            .map((method) => method.trim().toLowerCase())
            .filter((method) => AVANS_METHODS.has(method));
        this.methods = methods.length ? methods : undefined;
    }

    public get isEnabled(): boolean {
        return !!this.apiKey;
    }

    public async createOrder(params: ICreatePaymentOrderParams): Promise<IPaymentOrder | null> {
        if (!this.apiKey) return null;
        if (params.currency !== 'RUB') {
            this.logger.warn(`AVANS accepts RUB only, skipping ${params.currency} order`);
            return null;
        }

        const body: Record<string, unknown> = {
            title: (params.description ?? 'Оплата подписки').slice(0, 200),
            amount: Math.round(params.amount * 100),
            reference: params.orderId.slice(0, 64),
            metadata: { orderId: params.orderId.slice(0, 200) },
        };
        if (this.methods) body.methods = this.methods;
        // AVANS accepts only https redirect URLs on a host approved for the project.
        if (params.successRedirectUrl?.startsWith('https://')) {
            body.success_url = params.successRedirectUrl;
        }
        if (params.failRedirectUrl?.startsWith('https://')) {
            body.fail_url = params.failRedirectUrl;
        }

        try {
            const response = await axios.post<IAvansLinkResponse>(
                'https://api.avans.pro/v1/links',
                body,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${this.apiKey}`,
                        'Idempotency-Key': params.orderId.slice(0, 128),
                    },
                    timeout: 10_000,
                },
            );
            this.logger.log(`AVANS link created: ${response.data.id}`);
            return response.data.url
                ? { url: response.data.url, externalId: response.data.id }
                : null;
        } catch (error) {
            logProviderError(this.logger, 'AVANS', error);
            return null;
        }
    }
}
