import { Inject, Injectable } from '@nestjs/common';

import { IPaymentProvider } from './payment-provider.interface';

export const PAYMENT_PROVIDERS = Symbol('PAYMENT_PROVIDERS');

@Injectable()
export class PaymentProvidersService {
    constructor(@Inject(PAYMENT_PROVIDERS) private readonly providers: IPaymentProvider[]) {}

    public get enabled(): IPaymentProvider[] {
        return this.providers.filter((provider) => provider.isEnabled);
    }

    public get hasAny(): boolean {
        return this.enabled.length > 0;
    }
}
