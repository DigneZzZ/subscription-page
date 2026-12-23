import { randomUUID } from 'node:crypto';
import axios from 'axios';

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
    ICreatePaymentOrderParams,
    IPaymentOrder,
    IPaymentProvider,
    logProviderError,
} from '../payment-provider.interface';

interface IYooKassaPaymentResponse {
    id: string;
    status: string;
    confirmation?: { confirmation_url?: string };
}

/**
 * YooKassa (https://yookassa.ru/developers/api) — one-stage redirect payment (POST /v3/payments).
 * Env: YOOKASSA_SHOP_ID + YOOKASSA_SECRET_KEY, YOOKASSA_RETURN_URL (or PAYMENT_SUCCESS_URL).
 * Optional YOOKASSA_METHOD (one method; empty = the buyer picks on the YooKassa page) and
 * YOOKASSA_VAT_CODE + YOOKASSA_RECEIPT_EMAIL (+ YOOKASSA_TAX_SYSTEM_CODE) for 54-FZ receipts.
 * Confirmation arrives via the HTTP notification set in the YooKassa cabinet
 * (`payment.succeeded`, `object.metadata.orderId` = our orderId).
 */
@Injectable()
export class YooKassaProvider implements IPaymentProvider {
    public readonly name = 'yookassa';
    private readonly logger = new Logger(YooKassaProvider.name);
    private readonly shopId: string | undefined;
    private readonly secretKey: string | undefined;
    private readonly returnUrl: string | undefined;
    private readonly method: string | undefined;
    private readonly vatCode: number | undefined;
    private readonly receiptEmail: string | undefined;
    private readonly taxSystemCode: number | undefined;

    constructor(configService: ConfigService) {
        this.shopId = configService.get<string>('YOOKASSA_SHOP_ID');
        this.secretKey = configService.get<string>('YOOKASSA_SECRET_KEY');
        // YooKassa has a single return URL: the buyer lands there after success AND cancel.
        this.returnUrl =
            configService.get<string>('YOOKASSA_RETURN_URL') ??
            configService.get<string>('PAYMENT_SUCCESS_URL');
        this.method = configService.get<string>('YOOKASSA_METHOD');
        this.vatCode = configService.get<number>('YOOKASSA_VAT_CODE');
        this.receiptEmail = configService.get<string>('YOOKASSA_RECEIPT_EMAIL');
        this.taxSystemCode = configService.get<number>('YOOKASSA_TAX_SYSTEM_CODE');
    }

    public get isEnabled(): boolean {
        return !!this.shopId && !!this.secretKey && !!this.returnUrl;
    }

    public async createOrder(params: ICreatePaymentOrderParams): Promise<IPaymentOrder | null> {
        if (!this.shopId || !this.secretKey || !this.returnUrl) return null;

        const amount = { value: params.amount.toFixed(2), currency: params.currency };
        const description = (params.description ?? 'Оплата подписки').slice(0, 128);
        const body: Record<string, unknown> = {
            amount,
            // Without it YooKassa only holds the money and expects a separate capture call.
            capture: true,
            confirmation: { type: 'redirect', return_url: this.returnUrl },
            description,
            metadata: { orderId: params.orderId.slice(0, 512) },
        };
        if (this.method) body.payment_method_data = { type: this.method };
        if (this.vatCode !== undefined) {
            body.receipt = {
                customer: { email: params.customerEmail || this.receiptEmail },
                items: [
                    {
                        description,
                        quantity: 1,
                        amount,
                        vat_code: this.vatCode,
                        payment_subject: 'service',
                        payment_mode: 'full_payment',
                    },
                ],
                ...(this.taxSystemCode !== undefined
                    ? { tax_system_code: this.taxSystemCode }
                    : {}),
            };
        }

        try {
            const response = await axios.post<IYooKassaPaymentResponse>(
                'https://api.yookassa.ru/v3/payments',
                body,
                {
                    auth: { username: this.shopId, password: this.secretKey },
                    // Max 64 chars, so a UUID rather than the (possibly longer) orderId.
                    headers: { 'Idempotence-Key': randomUUID() },
                    timeout: 10_000,
                },
            );
            const url = response.data.confirmation?.confirmation_url;
            if (!url) {
                this.logger.error(
                    `YooKassa returned no confirmation_url (payment ${response.data.id}, ` +
                        `status ${response.data.status})`,
                );
                return null;
            }
            this.logger.log(`YooKassa payment created: ${response.data.id}`);
            return { url, externalId: response.data.id };
        } catch (error) {
            logProviderError(this.logger, 'YooKassa', error);
            return null;
        }
    }
}
