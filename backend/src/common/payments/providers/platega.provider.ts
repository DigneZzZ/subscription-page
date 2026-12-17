import axios from 'axios';

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
    ICreatePaymentOrderParams,
    IPaymentOrder,
    IPaymentProvider,
    logProviderError,
} from '../payment-provider.interface';

interface IPlategaResponse {
    transactionId: string;
    redirect: string;
    status: string;
}

// https://platega.io — env: PLATEGA_MERCHANT_ID + PLATEGA_SECRET
@Injectable()
export class PlategaProvider implements IPaymentProvider {
    public readonly name = 'platega';
    private readonly logger = new Logger(PlategaProvider.name);
    private readonly merchantId: string | undefined;
    private readonly secret: string | undefined;

    constructor(configService: ConfigService) {
        this.merchantId = configService.get<string>('PLATEGA_MERCHANT_ID');
        this.secret = configService.get<string>('PLATEGA_SECRET');
    }

    public get isEnabled(): boolean {
        return !!this.merchantId && !!this.secret;
    }

    public async createOrder(params: ICreatePaymentOrderParams): Promise<IPaymentOrder | null> {
        if (!this.merchantId || !this.secret) return null;

        const body = {
            paymentMethod: 2,
            paymentDetails: {
                amount: params.amount,
                currency: params.currency,
            },
            description: params.description ?? 'Оплата подписки',
            return: params.successRedirectUrl ?? 'https://t.me/',
            failedUrl: params.failRedirectUrl ?? 'https://t.me/',
            payload: params.orderId,
        };

        try {
            const response = await axios.post<IPlategaResponse>(
                'https://app.platega.io/transaction/process',
                body,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'X-MerchantId': this.merchantId,
                        'X-Secret': this.secret,
                    },
                    timeout: 10_000,
                },
            );
            this.logger.log(`Platega order created: ${response.data.transactionId}`);
            return response.data.redirect
                ? { url: response.data.redirect, externalId: response.data.transactionId }
                : null;
        } catch (error) {
            logProviderError(this.logger, 'Platega', error);
            return null;
        }
    }
}
