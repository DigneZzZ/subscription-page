import axios from 'axios';

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
    ICreatePaymentOrderParams,
    IPaymentOrder,
    IPaymentProvider,
    logProviderError,
} from '../payment-provider.interface';

interface ICardLinkResponse {
    link_page_url: string;
    bill_id: string;
}

// https://cardlink.link — env: CARDLINK_API_KEY + CARDLINK_SHOP_ID (+ CARDLINK_PAYER_PAYS_COMMISSION)
@Injectable()
export class CardLinkProvider implements IPaymentProvider {
    public readonly name = 'cardlink';
    private readonly logger = new Logger(CardLinkProvider.name);
    private readonly apiKey: string | undefined;
    private readonly shopId: string | undefined;
    private readonly payerPaysCommission: number;

    constructor(configService: ConfigService) {
        this.apiKey = configService.get<string>('CARDLINK_API_KEY');
        this.shopId = configService.get<string>('CARDLINK_SHOP_ID');
        this.payerPaysCommission = configService.get<number>('CARDLINK_PAYER_PAYS_COMMISSION') ?? 0;
    }

    public get isEnabled(): boolean {
        return !!this.apiKey && !!this.shopId;
    }

    public async createOrder(params: ICreatePaymentOrderParams): Promise<IPaymentOrder | null> {
        if (!this.apiKey || !this.shopId) return null;

        const body = new URLSearchParams();
        body.append('amount', params.amount.toFixed(2));
        body.append('order_id', params.orderId);
        body.append('description', params.description ?? params.orderId);
        body.append('name', params.orderId);
        body.append('type', 'normal');
        body.append('shop_id', this.shopId);
        body.append('currency_in', params.currency);
        body.append('payer_pays_commission', String(this.payerPaysCommission));
        if (params.successRedirectUrl) body.append('success_url', params.successRedirectUrl);
        if (params.failRedirectUrl) body.append('fail_url', params.failRedirectUrl);

        try {
            const response = await axios.post<ICardLinkResponse>(
                'https://cardlink.link/api/v1/bill/create',
                body,
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        Authorization: `Bearer ${this.apiKey}`,
                    },
                    timeout: 10_000,
                },
            );
            this.logger.log(`CardLink order created: ${response.data.bill_id}`);
            if (!response.data.link_page_url || !response.data.bill_id) return null;
            return { url: response.data.link_page_url, externalId: response.data.bill_id };
        } catch (error) {
            logProviderError(this.logger, 'CardLink', error);
            return null;
        }
    }
}
