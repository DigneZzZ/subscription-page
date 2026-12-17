import { createHash } from 'node:crypto';
import axios from 'axios';

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
    ICreatePaymentOrderParams,
    IPaymentOrder,
    IPaymentProvider,
    logProviderError,
} from '../payment-provider.interface';

interface IOnePaymentFormResponse {
    url?: string;
    error_code?: number;
}

/**
 * 1Payment signature: md5(<method> + <params without sign, sorted A–Z, "k=v" joined by "&">
 * + <project API key>), lowercase hex. Values are signed as sent (not URL-encoded).
 * Callbacks use the same scheme without the method prefix.
 */
export const signOnePayment = (
    params: Record<string, string>,
    apiKey: string,
    method = '',
): string => {
    const query = Object.keys(params)
        .filter((key) => key !== 'sign')
        .sort()
        .map((key) => `${key}=${params[key]}`)
        .join('&');
    return createHash('md5').update(`${method}${query}${apiKey}`).digest('hex');
};

/**
 * 1Payment (https://docs.1payment.com) — hosted card form (`init_form`).
 * Env: ONEPAYMENT_PARTNER_ID + ONEPAYMENT_PROJECT_ID + ONEPAYMENT_API_KEY + ONEPAYMENT_SHOP_URL,
 * optional ONEPAYMENT_RECURRING=true (request a card token for autopay).
 * Confirmation arrives via the project's notify_url callback (`user_data` = our orderId,
 * `status` 3 = SUCCESS).
 */
@Injectable()
export class OnePaymentProvider implements IPaymentProvider {
    public readonly name = 'onepayment';
    private readonly logger = new Logger(OnePaymentProvider.name);
    private readonly partnerId: string | undefined;
    private readonly projectId: string | undefined;
    private readonly apiKey: string | undefined;
    private readonly shopUrl: string | undefined;
    private readonly recurring: boolean;

    constructor(configService: ConfigService) {
        this.partnerId = configService.get<string>('ONEPAYMENT_PARTNER_ID');
        this.projectId = configService.get<string>('ONEPAYMENT_PROJECT_ID');
        this.apiKey = configService.get<string>('ONEPAYMENT_API_KEY');
        this.shopUrl = configService.get<string>('ONEPAYMENT_SHOP_URL');
        this.recurring = configService.get<boolean>('ONEPAYMENT_RECURRING') === true;
    }

    public get isEnabled(): boolean {
        return !!this.partnerId && !!this.projectId && !!this.apiKey && !!this.shopUrl;
    }

    public async createOrder(params: ICreatePaymentOrderParams): Promise<IPaymentOrder | null> {
        if (!this.partnerId || !this.projectId || !this.apiKey || !this.shopUrl) return null;

        const description = params.description ?? 'Оплата подписки';
        const body: Record<string, string> = {
            partner_id: this.partnerId,
            project_id: this.projectId,
            amount: params.amount.toFixed(2),
            user_data: params.orderId,
            user_id: params.customerId ?? params.orderId,
            shop_url: this.shopUrl,
            description,
            payment_form_description: description,
        };
        if (params.successRedirectUrl) body.success_url = params.successRedirectUrl;
        if (params.failRedirectUrl) body.failure_url = params.failRedirectUrl;
        // Ask 1Payment for a recurring token (returned as `token` in the notify_url callback
        // after SUCCESS). Charging/unbinding the token is done by the billing that stores it.
        if (this.recurring) body.subscribe = '1';
        body.sign = signOnePayment(body, this.apiKey, 'init_form');

        try {
            const response = await axios.post<IOnePaymentFormResponse>(
                'https://api.1payment.com/init_form',
                new URLSearchParams(body),
                {
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    timeout: 10_000,
                },
            );
            if (!response.data.url) {
                this.logger.error(`1Payment init_form error: ${JSON.stringify(response.data)}`);
                return null;
            }
            this.logger.log(`1Payment form created for ${params.orderId}`);
            return { url: response.data.url };
        } catch (error) {
            logProviderError(this.logger, '1Payment', error);
            return null;
        }
    }
}
