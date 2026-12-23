import { Global, Module } from '@nestjs/common';

import { PAYMENT_PROVIDERS, PaymentProvidersService } from './payment-providers.service';
import { OnePaymentProvider } from './providers/onepayment.provider';
import { CardLinkProvider } from './providers/cardlink.provider';
import { YooKassaProvider } from './providers/yookassa.provider';
import { IPaymentProvider } from './payment-provider.interface';
import { PlategaProvider } from './providers/platega.provider';
import { AvansProvider } from './providers/avans.provider';
import { WataProvider } from './providers/wata.provider';

/** Every supported gateway. A gateway is used only when its env vars are set. */
const PAYMENT_PROVIDER_CLASSES = [
    WataProvider,
    PlategaProvider,
    CardLinkProvider,
    AvansProvider,
    OnePaymentProvider,
    YooKassaProvider,
];

@Global()
@Module({
    providers: [
        ...PAYMENT_PROVIDER_CLASSES,
        {
            provide: PAYMENT_PROVIDERS,
            useFactory: (...providers: IPaymentProvider[]) => providers,
            inject: PAYMENT_PROVIDER_CLASSES,
        },
        PaymentProvidersService,
    ],
    exports: [PaymentProvidersService],
})
export class PaymentsModule {}
