import axios from 'axios';

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
    ICreatePaymentOrderParams,
    IPaymentOrder,
    IPaymentProvider,
    logProviderError,
} from '../payment-provider.interface';

interface IWataOrderResponse {
    id: string;
    url: string;
}

// https://wata.pro — env: WATA_API_KEY
@Injectable()
export class WataProvider implements IPaymentProvider {
    public readonly name = 'wata';
    private readonly logger = new Logger(WataProvider.name);
    private readonly apiKey: string | undefined;

    constructor(configService: ConfigService) {
        this.apiKey = configService.get<string>('WATA_API_KEY');
    }

    public get isEnabled(): boolean {
        return !!this.apiKey;
    }

    public async createOrder(params: ICreatePaymentOrderParams): Promise<IPaymentOrder | null> {
        if (!this.apiKey) return null;

        const data: Record<string, string> = {
            amount: params.amount.toFixed(2),
            currency: params.currency,
            orderId: params.orderId,
        };
        if (params.successRedirectUrl) data.successRedirectUrl = params.successRedirectUrl;
        if (params.failRedirectUrl) data.failRedirectUrl = params.failRedirectUrl;

        try {
            const response = await axios.post<IWataOrderResponse>(
                'https://api.wata.pro/api/h2h/links',
                data,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${this.apiKey}`,
                    },
                    timeout: 10_000,
                },
            );
            this.logger.log(`Wata order created: ${response.data.id}`);
            return response.data.url
                ? { url: response.data.url, externalId: response.data.id }
                : null;
        } catch (error) {
            logProviderError(this.logger, 'Wata', error);
            return null;
        }
    }
}
