# Changelog

## [7.9.0](https://github.com/DigneZzZ/subscription-page/compare/v7.8.0...v7.9.0) (2026-12-23)


### Features

* Aurora layout (LAYOUT_PRESET=j) ([f52feee](https://github.com/DigneZzZ/subscription-page/commit/f52feee5a648923b44815e017923f86cc7d85069))
* **chatwoot:** page-styled support launcher, CHATWOOT_LAUNCHER modes ([acf6b03](https://github.com/DigneZzZ/subscription-page/commit/acf6b03b92a90a3465166ceab1f6abd65ea18607))
* **chatwoot:** same-origin relay for the widget (CHATWOOT_PROXY=1) ([856421e](https://github.com/DigneZzZ/subscription-page/commit/856421e7afba8af3513ccfbaa4156b5fc54fadd0))
* **chatwoot:** sync widget locale/theme, env appearance options, tests ([e2e9618](https://github.com/DigneZzZ/subscription-page/commit/e2e9618d77bd011926b4d3bd54de5839b91104cc))
* configurable offer link in the footer of every layout ([0c2ccc0](https://github.com/DigneZzZ/subscription-page/commit/0c2ccc0e959b717b1730505fac798f5526432ec3))
* EFFECTS env — visual effects toggleable on any layout ([cff6d7d](https://github.com/DigneZzZ/subscription-page/commit/cff6d7dfbf5955c704c23acc042ff29715d4302f))
* EFFECTS env — эффекты включаются на любой раскладке ([5050f06](https://github.com/DigneZzZ/subscription-page/commit/5050f062492f219115116a3faedc322594bcebca))
* **frontend:** add configurable Frost traffic preview ([00693d4](https://github.com/DigneZzZ/subscription-page/commit/00693d420f8ef912b9aaf58e9f3793a134d7b941))
* **frontend:** add Frost subscription layout ([03f8ff3](https://github.com/DigneZzZ/subscription-page/commit/03f8ff3c0d5521eb59fe9eae5e894f9a790aad5b))
* **frontend:** Aurora layout (LAYOUT_PRESET=j) — animated blobs, glass hero, ring-as-reset-button ([3925e17](https://github.com/DigneZzZ/subscription-page/commit/3925e17fdef01ee254c5b844573f8d113b619cb7))
* **frontend:** Network (k) and Billboard (l) layouts ([6f138a7](https://github.com/DigneZzZ/subscription-page/commit/6f138a7c2d2d1ea307c52ca8794994846ba31caa))
* Network (k) и Billboard (l) раскладки ([1b5b12b](https://github.com/DigneZzZ/subscription-page/commit/1b5b12b3274fb747a4a689c6a55a40d20e805cb2))
* optional header Pay button (HEADER_PAY_BUTTON) + 4 new color themes ([25cb88a](https://github.com/DigneZzZ/subscription-page/commit/25cb88af5e20e9e53dab129a957b549ede07b967))
* optional header Pay button + themes 9-12 ([72f589f](https://github.com/DigneZzZ/subscription-page/commit/72f589f1626400f467825b29be63335be1226652))
* pluggable payment providers (AVANS, 1Payment), Frost coach hints ([c7b4a15](https://github.com/DigneZzZ/subscription-page/commit/c7b4a1502e7e082e7b939ce8f18ce3f779cf3363))
* port remaining upstream v8.0.0 changes ([c1824fa](https://github.com/DigneZzZ/subscription-page/commit/c1824fa0b2b694bdfe20ffe91eca3b58e791cc33))
* port remaining upstream v8.0.0 changes ([bd34afa](https://github.com/DigneZzZ/subscription-page/commit/bd34afa71ad9e8fdf10c43d001e0b0d70245afcc))
* YooKassa payment provider ([8a281ed](https://github.com/DigneZzZ/subscription-page/commit/8a281edfac8c035ea5f2157d242aaa106abb4619))


### Bug Fixes

* **backend:** support Remnawave panel 3.x numeric user ids in HWID API ([32e887b](https://github.com/DigneZzZ/subscription-page/commit/32e887ba87223ffde9d4d0149d85e747482510fe))
* **backend:** support Remnawave panel 3.x numeric user ids in HWID API ([00b3573](https://github.com/DigneZzZ/subscription-page/commit/00b35737995a6cb1a3b3fc07f99f45f208ba4838))

## [7.8.0](https://github.com/DigneZzZ/subscription-page/compare/v7.7.0...v7.8.0) (2026-07-18)


### Features

* **backend:** THEME_PRESET/LAYOUT_PRESET/PREVIEW env with pure resolvers ([8250ee7](https://github.com/DigneZzZ/subscription-page/commit/8250ee7d9e6624de110f521c55ebc0fbbd15193f))
* **config:** SHM_INTEGRATION_ENABLED master switch ([09e5a49](https://github.com/DigneZzZ/subscription-page/commit/09e5a49b81d893e56fdb19fb1570b71051e97217))
* hero as default layout + full-width hero action buttons ([9630388](https://github.com/DigneZzZ/subscription-page/commit/9630388c4285cc30f5db9952ae88a4cc95d4cbc5))
* hero becomes the default layout; hero action buttons stack full-width ([ab3b1b3](https://github.com/DigneZzZ/subscription-page/commit/ab3b1b3205639f70061e7f5ef026c0ec170f7c12))
* **hwid:** 404 challenge/verify when not in telegram mode ([7dc24c4](https://github.com/DigneZzZ/subscription-page/commit/7dc24c47fe1e257a8c058989022726246fc1845e))
* **hwid:** axios wrappers for panel HWID device endpoints ([215d3af](https://github.com/DigneZzZ/subscription-page/commit/215d3af0b418a6f38f265834c3de161bc77cd1b0))
* **hwid:** challenge/session store with codes, blocks, bounded state (tested) ([c44e28c](https://github.com/DigneZzZ/subscription-page/commit/c44e28cbf5a4e7a5263b5a18336bd10229a64705))
* **hwid:** config, constants, env docs, and jest harness ([38f1e14](https://github.com/DigneZzZ/subscription-page/commit/38f1e14c7a87164129568fcfe09b083085d2956d))
* **hwid:** device-management controller with IDOR + session guards ([65766c6](https://github.com/DigneZzZ/subscription-page/commit/65766c6a6673363fb235d34b3db0e33af5653398))
* **hwid:** device-management orchestration service ([f9b05c5](https://github.com/DigneZzZ/subscription-page/commit/f9b05c58131d36e15564864dcc4edcb555762eba))
* **hwid:** English-only HTML Telegram messages with code in &lt;pre&gt; ([5e9d43c](https://github.com/DigneZzZ/subscription-page/commit/5e9d43c913d2e5f8059531f43af9b154ff1fb90b))
* **hwid:** expose feature-enabled flag to the subscription page ([735b2b2](https://github.com/DigneZzZ/subscription-page/commit/735b2b2c12e8bcf8468f6ac05d7983ade857c2cc))
* **hwid:** HWID_MANAGEMENT_MODE resolver, config, constants, env docs ([13a3fa2](https://github.com/DigneZzZ/subscription-page/commit/13a3fa2e8449ac20225c66ffdb4a76fe67b25418))
* **hwid:** mode-aware authorization, open-mode device access + rate-limit ([991b7f6](https://github.com/DigneZzZ/subscription-page/commit/991b7f60a0f8f5b3545009df05a990eb8ab449da))
* **hwid:** page enabled flag reflects resolved HWID mode ([21f75f6](https://github.com/DigneZzZ/subscription-page/commit/21f75f650d8c0a373ea2befe8d3d32da19bad87e))
* **hwid:** resume live management session on modal open with accurate TTL ([b958b40](https://github.com/DigneZzZ/subscription-page/commit/b958b40e0c954998365ba4a212ab62a673c29b05))
* **hwid:** Telegram notifier with leak-safe logging and plain-text messages ([83619b0](https://github.com/DigneZzZ/subscription-page/commit/83619b064f45d57cbd1b7bd4720aa612991c149c))
* **hwid:** wire module, JWT-guard /api/devices, exclude from global prefix ([bf58215](https://github.com/DigneZzZ/subscription-page/commit/bf58215465b5c1bdecf39ef69da61078385a2f1e))
* pass ui preset (theme/layout/preview) to page via EJS #ui div ([bd30ffc](https://github.com/DigneZzZ/subscription-page/commit/bd30ffc6500d0702d3e7b328a345ed9a38b63e40))
* **root:** SHM mode counts as a payment provider (button visible without gateway creds) ([a35221b](https://github.com/DigneZzZ/subscription-page/commit/a35221b844d38d842b2a03c527c0b3c964c16935))
* **shm:** add payment-create template + serviceId in webhook (complete two-step flow) ([9d4de37](https://github.com/DigneZzZ/subscription-page/commit/9d4de378ba7b3422ee767d503f96e27454ceb1ed))
* **shm:** reset threshold from SHM config.subscription_page.reset_min_usage_percent ([3276620](https://github.com/DigneZzZ/subscription-page/commit/32766202f14b9c9d8240a4f458136f531435245b))
* **shm:** SHM-owned payment — add public pay page, drop payment-create ([6fce421](https://github.com/DigneZzZ/subscription-page/commit/6fce4215fddabc2bc2ca0003dc5c16da52212ff3))
* **shm:** SHM-owned traffic reset — reset.tpl + charge-and-reset-traffic shortUuid ([ac1728b](https://github.com/DigneZzZ/subscription-page/commit/ac1728b0377d88ab3f5b0551b564c71f17aa137d))
* **shm:** traffic reset honors TRAFFIC_RESET_MIN_PERCENT ([dd8bad1](https://github.com/DigneZzZ/subscription-page/commit/dd8bad1b32f7732129747df64519a0bbaab07a06))
* **tariffs:** allow_to_order filter + names/descriptions + per-tariff id selection ([74f705e](https://github.com/DigneZzZ/subscription-page/commit/74f705e31420112fe4437645347b9d2fcaf9085c))
* **tariffs:** grouped accordion UI, day-based plans, UTF-8 fix, descriptions with icons ([6a9d93b](https://github.com/DigneZzZ/subscription-page/commit/6a9d93b4cd98daea52d2973143211cb104e7cf7b))
* theme/layout presets (THEME_PRESET, LAYOUT_PRESET, PREVIEW) ([185768b](https://github.com/DigneZzZ/subscription-page/commit/185768b33e7164a789edaeb5b46d1aad38a9186e))


### Bug Fixes

* **config:** accept SHM tariffs (SHM_TARIFFS_URL+SHM_TARIFF_CATEGORY) as a tariff source ([0b1ec9d](https://github.com/DigneZzZ/subscription-page/commit/0b1ec9d3f4f64c4863316aa25a80ba22823b0d20))
* **hwid:** bound sessions map; document transitive bound of block maps ([2d79a30](https://github.com/DigneZzZ/subscription-page/commit/2d79a308cc57cb056685f2eefb71b3fe235eda75))
* **hwid:** HTML-escape all interpolated values in Telegram messages (defense-in-depth) ([492da9b](https://github.com/DigneZzZ/subscription-page/commit/492da9b3c53c9e86f84bda196000a2d432aef4d8))
* keep preview panel above the sticky header, plus doc/schema cleanups ([5bf112e](https://github.com/DigneZzZ/subscription-page/commit/5bf112e4ec4263a5bf756e7cba2bf398c0dfc426))
* server-rendered initial background per theme preset ([4511af4](https://github.com/DigneZzZ/subscription-page/commit/4511af4faa62fd325d0cc6bb5b58e4d49f50ef8f))
* **shm:** keep reset button visibility env-driven (TRAFFIC_RESET_MIN_PERCENT) ([273aab7](https://github.com/DigneZzZ/subscription-page/commit/273aab773350fd767cff9c37dede6af127ccb66b))
* **shm:** payment-confirm provider detection robust to form-urlencoded POST ([fed3fb3](https://github.com/DigneZzZ/subscription-page/commit/fed3fb345c4ad0bc39cc80fe53a1b05434423d11))
* **shm:** payment-confirm reads ps from query string (POST body shadowed it) ([5a48e2e](https://github.com/DigneZzZ/subscription-page/commit/5a48e2ef2d962ee1aa55ced32646b4994cebb542))
* **shm:** reset.tpl internal call uses request host; dynamic reset price (hide env stub) ([a9ce383](https://github.com/DigneZzZ/subscription-page/commit/a9ce383ee71efa5ccaaf96afa66de51caef52e32))
* **shm:** tolerate SHM_TARIFFS_URL ending in /tariffs (avoid /tariffs/tariffs) ([b45dd83](https://github.com/DigneZzZ/subscription-page/commit/b45dd8341e58fdb02e96fa962aa0d15ef50f35e1))

## [7.7.0](https://github.com/DigneZzZ/subscription-page/compare/v7.6.0...v7.7.0) (2026-06-28)


### Features

* **config:** add SHM_TARIFFS_URL and SHM_TARIFF_CATEGORY env ([ceef326](https://github.com/DigneZzZ/subscription-page/commit/ceef326a01ea4f55d4d4191c13a533256f3effc5))
* **root:** source tariffs and pricing from SHM with env fallback ([2457705](https://github.com/DigneZzZ/subscription-page/commit/24577054abfde8d4035228220496894e257112be))
* SHM billing integration (tariffs source + payment-confirm webhooks) ([7bf40ec](https://github.com/DigneZzZ/subscription-page/commit/7bf40ec26210ead036e4a264cc993ef077764e2f))
* **shm:** add ShmTariffsService to source tariffs from SHM ([f1b534e](https://github.com/DigneZzZ/subscription-page/commit/f1b534e365de3f8016d98b77cadfd7cfc359bf0a))

## [7.6.0](https://github.com/DigneZzZ/subscription-page/compare/v7.5.0...v7.6.0) (2026-06-24)


### Features

* **security:** port upstream v7.2.6 — trusted-proxy client IP + hardening ([bec8a78](https://github.com/DigneZzZ/subscription-page/commit/bec8a7853d1bb7d8445a5ecee4384be88fdb29a9))

## [7.5.0](https://github.com/DigneZzZ/subscription-page/compare/v7.4.0...v7.5.0) (2026-06-24)


### Features

* **payments:** gate reset button by minimum traffic-usage percent ([eb1a9cf](https://github.com/DigneZzZ/subscription-page/commit/eb1a9cff282ed7d1fdda827976a6c7438d11df5f))

## [7.4.0](https://github.com/DigneZzZ/subscription-page/compare/v7.3.1...v7.4.0) (2026-06-24)


### Features

* **cardlink:** support optional order description ([3bea89e](https://github.com/DigneZzZ/subscription-page/commit/3bea89eaa7738bac677020f98482bfb6b287984f))
* **config:** add TRAFFIC_RESET_PRICE env var ([522f777](https://github.com/DigneZzZ/subscription-page/commit/522f77767f0d4140aaaff82b035dd037300f33fa))
* **payments:** add authenticated /api/pay/reset endpoint ([bdfe5d6](https://github.com/DigneZzZ/subscription-page/commit/bdfe5d6c382a1eb633a26ac8e18129e3c9d8f07f))
* **payments:** expose traffic-reset price to the page via #pmt data ([4228aaf](https://github.com/DigneZzZ/subscription-page/commit/4228aaf2a9e4e9de3f9bab5c97367941db188e36))
* **payments:** shared payment core with traffic-reset product and typed webhook ([d6269f1](https://github.com/DigneZzZ/subscription-page/commit/d6269f153fd0fe05825192aec1c94505f0365618))

## [7.3.1](https://github.com/DigneZzZ/subscription-page/compare/v7.3.0...v7.3.1) (2026-06-20)


### Bug Fixes

* **security:** URL injection, payment IDOR, and rate-limit DoS ([25b1103](https://github.com/DigneZzZ/subscription-page/commit/25b1103bf397eb627623d98233d32b9a3013dc4c))

## [7.3.0](https://github.com/DigneZzZ/subscription-page/compare/v7.2.0...v7.3.0) (2026-05-14)


### Features

* show 'preparing payment link' interstitial before provider redirect ([43570ab](https://github.com/DigneZzZ/subscription-page/commit/43570ab823daa3bb6eff3f0769d03335c5929780))


### Bug Fixes

* **payment:** create orders only on user click, not on page render ([a97acc4](https://github.com/DigneZzZ/subscription-page/commit/a97acc451a6d99068d3c0f49060c19bfd9979ecf))

## [7.2.0](https://github.com/DigneZzZ/subscription-page/compare/v7.1.8...v7.2.0) (2026-05-06)


### Features

* add CardLink env vars and paired validation to config schema ([9c9a785](https://github.com/DigneZzZ/subscription-page/commit/9c9a785cb68a6bfb18288d2bc3635eaa551c29f9))
* add CardLinkModule and barrel export ([3026d57](https://github.com/DigneZzZ/subscription-page/commit/3026d571fab13c91f84b9a61368536047242158b))
* add CardLinkService implementation ([62fb640](https://github.com/DigneZzZ/subscription-page/commit/62fb6400dc47996776558cef25ae251f31dcd39e))
* add Chatwoot live chat widget integration ([e8ce42d](https://github.com/DigneZzZ/subscription-page/commit/e8ce42de4442c72a8e1a8ab8b2d970b148b38557))
* add configurable raw keys display option ([b6cadff](https://github.com/DigneZzZ/subscription-page/commit/b6cadffffa9481ca7969fd45ba8ee4a499be78cd))
* add EGAMES_COOKIE configuration and set it in Axios headers ([24d5fa6](https://github.com/DigneZzZ/subscription-page/commit/24d5fa6206efdebf80298eb2306aef6b0e48c68a))
* add HappCryptoLink template variable, add  support for `HideGetLinkButton` ([4e9ab14](https://github.com/DigneZzZ/subscription-page/commit/4e9ab14c3164249612e93cbad789440eb330e95f))
* add MARZBAN_LEGACY_DROP_REVOKED_SUBSCRIPTIONS configuration ([e2d9ca9](https://github.com/DigneZzZ/subscription-page/commit/e2d9ca92e49e644d3731d75129d49f66cdcd0d2a))
* add MARZBAN_LEGACY_SUBSCRIPTION_VALID_FROM to config and enhance logging in token verification ([66796ae](https://github.com/DigneZzZ/subscription-page/commit/66796ae4faeaa2b16e8239995d8060bf87bca020))
* add payment button to subscription page ([734768f](https://github.com/DigneZzZ/subscription-page/commit/734768f24d1b231c1ae41eaec6cb1ae152a6493e))
* add Platega payment provider with random rotation, shared tariffs, semver CI ([e95b6a4](https://github.com/DigneZzZ/subscription-page/commit/e95b6a4cf622703605785eaa3ce6c07579241463))
* add SUPPORT_EMAIL env and mailto support button ([b55246b](https://github.com/DigneZzZ/subscription-page/commit/b55246b6fd511196aff7e2ac7ab535a69049316d))
* add Wata payment gateway integration ([829e927](https://github.com/DigneZzZ/subscription-page/commit/829e9276bbe5b7d89e69963bf8c44311a564eb91))
* additional support for legacy Marzban JWT-based shortUuids ([543e37a](https://github.com/DigneZzZ/subscription-page/commit/543e37a7b3c33f2c2b512e6170d320e9885d93f4))
* dynamic subpage configuration ([60e3c4d](https://github.com/DigneZzZ/subscription-page/commit/60e3c4df7aa28339b71984b100d1d462f58e1b29))
* enhance AxiosService logging and update ignored headers ([078c01b](https://github.com/DigneZzZ/subscription-page/commit/078c01b2a2b0764823e5c1b4fd771ec8baebe6bb))
* enhance global prefix configuration logging ([87515ec](https://github.com/DigneZzZ/subscription-page/commit/87515eccd820cd8ee7d9e207752c1db119e8a2d4))
* enhance subscription page configuration ([a5d98cf](https://github.com/DigneZzZ/subscription-page/commit/a5d98cf591757c961cb6f2bc53cad205ecdf03d1))
* expand generic path handling in RootService ([9a824a0](https://github.com/DigneZzZ/subscription-page/commit/9a824a0be04d0beb8c9228734752e34a52679443))
* forward CardLink bill_id to payment webhook ([7d7068f](https://github.com/DigneZzZ/subscription-page/commit/7d7068ff6a82014a82299a15b982840728ca5a08))
* HMAC identity verification for Chatwoot widget ([bc2ce96](https://github.com/DigneZzZ/subscription-page/commit/bc2ce96d57d2927e619d0c95522cd4cba9565a23))
* implement onModuleInit and getAuthStatus in AxiosService ([b3fb508](https://github.com/DigneZzZ/subscription-page/commit/b3fb508f27889b3bb3ce9b3d98afce89b0b21037))
* integrate CardLink provider into payment rotation ([0aadd0c](https://github.com/DigneZzZ/subscription-page/commit/0aadd0cd4ba968d1ff99023895fd968f4fe7a23a))
* nestjs backend ([4689df0](https://github.com/DigneZzZ/subscription-page/commit/4689df077405f106a6f1c9487f206c2b8716fc76))
* NestJS backend (move from Go) ([ed255c0](https://github.com/DigneZzZ/subscription-page/commit/ed255c017d2e13cdddcfd167cf4fc99ecae6b1c3))
* prefix payment orderId with user telegramId ([2061315](https://github.com/DigneZzZ/subscription-page/commit/2061315f753c71edf565f590d943737ab1c092b9))
* register CardLinkModule in AppModule ([e08a460](https://github.com/DigneZzZ/subscription-page/commit/e08a4605f20c3d6583036f9089bbf6180258b1df))
* strict response validation ([1e599e4](https://github.com/DigneZzZ/subscription-page/commit/1e599e4a3786974d6cfeef3a45ee7d9499751703))


### Bug Fixes

* add cache control headers to Axios requests ([c8aad63](https://github.com/DigneZzZ/subscription-page/commit/c8aad636faf702d257e32d733fe985f2a0f3d6e1))
* add request path check to destroy socket for asset and locale requests in root controller ([d27535c](https://github.com/DigneZzZ/subscription-page/commit/d27535c693195ec62f1bf06ae737e66f8121ee62))
* correct logic for REMNAWAVE_API_TOKEN validation in config schema ([81c5e11](https://github.com/DigneZzZ/subscription-page/commit/81c5e111059f9a7c7c4280f73a2dbe345841ecb6))
* default backend options ([6431d11](https://github.com/DigneZzZ/subscription-page/commit/6431d11176c19b8471ba872354151cd0cec19627))
* do not filter input headers ([dabcfd7](https://github.com/DigneZzZ/subscription-page/commit/dabcfd7b3c0abf5f1898a6f2cd23c827bae13c97))
* duplicate entry ([68ee0e1](https://github.com/DigneZzZ/subscription-page/commit/68ee0e17558810621801aeb246d11a4536ac4f2f))
* enforce required field for REMNAWAVE_API_TOKEN in configuration schema ([86c6a86](https://github.com/DigneZzZ/subscription-page/commit/86c6a86a18408d31b3351c9551f64cbc81606dad))
* enhance environment configuration validation ([8cfd8e3](https://github.com/DigneZzZ/subscription-page/commit/8cfd8e35d292a48f55c8d811362348a2d0e6ab97))
* enhance error logging ([deee4fd](https://github.com/DigneZzZ/subscription-page/commit/deee4fd052e91214464b3b6fc1809086e13ca794))
* enhance text formatting in installation guide widget for better readability ([28e3bc5](https://github.com/DigneZzZ/subscription-page/commit/28e3bc572d8127865a226ac43e537fc95d1eea03))
* fail fast on invalid subpage config during startup ([b929ba6](https://github.com/DigneZzZ/subscription-page/commit/b929ba6098cbd774abb62b130b2e824bb96e5ac1))
* filter out ignored headers in subscription data response in root service ([4c24ded](https://github.com/DigneZzZ/subscription-page/commit/4c24dedab4c9e00d097a6371e42459f9cbbc79cf))
* improve error handling ([3c76e2b](https://github.com/DigneZzZ/subscription-page/commit/3c76e2ba6b194ec7b390702049f678caf83b8f73))
* improve error logging in returnWebpage method ([d524a8a](https://github.com/DigneZzZ/subscription-page/commit/d524a8a79015132fdbe3ddf62dfd8ecc7ee59a9f))
* improve REMNAWAVE_API_TOKEN validation ([ecd2929](https://github.com/DigneZzZ/subscription-page/commit/ecd29295c59b96eeb1e629ffc14c29c32116d324))
* logging for Remnawave connection status ([61452b4](https://github.com/DigneZzZ/subscription-page/commit/61452b429995d159b6bc2105585204bcbd2a8e85))
* normalize ignored header names in subscription data response in root service ([a360934](https://github.com/DigneZzZ/subscription-page/commit/a36093439355965793d9eeec9d72ea7236b715ca))
* read user from subscriptionData.response.user ([2d3c49b](https://github.com/DigneZzZ/subscription-page/commit/2d3c49b3ff3318d14b07ded98ac28b24fa0df518))
* remove exit call from AxiosService error handling ([350a1eb](https://github.com/DigneZzZ/subscription-page/commit/350a1eb6b00339059ea675dbc780756864eb52a9))
* remove specifiic headers ([7345536](https://github.com/DigneZzZ/subscription-page/commit/7345536f2d766fb00cf0cd3cf136bf5f9ce9d19a))
* secret generation ([a236831](https://github.com/DigneZzZ/subscription-page/commit/a2368311f990af68ff7f210e468c0834321fc9ed))
* update documentation links and logo URL ([46964c7](https://github.com/DigneZzZ/subscription-page/commit/46964c7f881d8682032f6946791d3f708abf0085))
* update headers to remove ([469ddc2](https://github.com/DigneZzZ/subscription-page/commit/469ddc2a2f770286adbb6570306694d84e5e79db))
* update no-robots middleware to enhance search engine indexing directives ([4d8910b](https://github.com/DigneZzZ/subscription-page/commit/4d8910be32726b7ecb8c207481937acf86db0be3))
* update no-robots middleware to enhance search engine indexing directives ([27aaf83](https://github.com/DigneZzZ/subscription-page/commit/27aaf8386b27a99f44ecc0afe3a2ab7949664572))
* update subscription URL handling and version bump ([24011c6](https://github.com/DigneZzZ/subscription-page/commit/24011c6223f43787a9117ba6b2fe15b3f221ab6d))
