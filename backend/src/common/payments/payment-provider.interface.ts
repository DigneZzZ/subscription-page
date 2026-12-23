import { AxiosError } from 'axios';

import { Logger } from '@nestjs/common';

export interface ICreatePaymentOrderParams {
    /** Amount in major units (e.g. 499 = 499.00 RUB). */
    amount: number;
    currency: string;
    /** Our order id; providers echo it back in their callbacks. */
    orderId: string;
    description?: string;
    /** Stable payer id (shortUuid) for providers that require one (anti-fraud). */
    customerId?: string;
    /** Buyer's email from the panel, for fiscal receipts. */
    customerEmail?: string;
    successRedirectUrl?: string;
    failRedirectUrl?: string;
}

export interface IPaymentOrder {
    /** Payment page the buyer is redirected to. */
    url: string;
    /** Provider-side payment/bill id, when the provider returns one. */
    externalId?: string;
}

/**
 * A payment gateway. To add a new one: implement this interface in
 * `providers/<name>.provider.ts`, register the class in `PAYMENT_PROVIDER_CLASSES`
 * (payments.module.ts) and add its env vars to config.schema.ts.
 */
export interface IPaymentProvider {
    /** Short id, sent as `provider` in the outgoing payment webhook. */
    readonly name: string;
    readonly isEnabled: boolean;
    createOrder(params: ICreatePaymentOrderParams): Promise<IPaymentOrder | null>;
}

export const logProviderError = (logger: Logger, provider: string, error: unknown): void => {
    if (error instanceof AxiosError) {
        const data = error.response?.data ? JSON.stringify(error.response.data) : error.message;
        logger.error(`${provider} API error (${error.response?.status}): ${data}`);
    } else {
        logger.error(`${provider} API unexpected error: ${error}`);
    }
};
