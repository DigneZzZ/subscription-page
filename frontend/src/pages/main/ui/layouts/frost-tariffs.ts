import { IPaymentTariff } from '@entities/payment-store'

export interface IFrostTariffTraffic {
    /** Comparable size in GB; Infinity for unlimited plans. */
    gb: number
    unit: '' | 'GB' | 'MB' | 'TB'
    unlimited: boolean
    value: string
}

export interface IFrostTariff {
    /** Traffic is above the smallest traffic offered in the catalog. */
    boosted: boolean
    devices?: number
    /** Device limit is above the smallest one offered in the catalog. */
    devicesBoosted: boolean
    /** Index in the original tariffs array (used for selection / payment). */
    index: number
    perMonth?: number
    /** Saving vs. the same plan bought monthly, in percent (only when >= 5). */
    savingPercent?: number
    tariff: IPaymentTariff
    traffic?: IFrostTariffTraffic
}

export interface IFrostTariffGroup {
    days: number
    items: IFrostTariff[]
    key: string
    months: number
}

const UNIT_GB: Record<string, number> = { MB: 1 / 1024, GB: 1, TB: 1024 }

const normalizeUnit = (raw: string): IFrostTariffTraffic['unit'] => {
    const unit = raw.toLowerCase()
    if (unit.startsWith('т') || unit.startsWith('t')) return 'TB'
    if (unit.startsWith('м') || unit.startsWith('m')) return 'MB'
    return 'GB'
}

export const parseTraffic = (text: string): IFrostTariffTraffic | undefined => {
    if (/безлимит|unlimited|∞/i.test(text)) {
        return { gb: Infinity, unlimited: true, value: '∞', unit: '' }
    }
    const match = /(\d+(?:[.,]\d+)?)\s*(тб|гб|мб|tb|gb|mb)(?![a-zа-яё])/i.exec(text)
    if (!match) return undefined
    const unit = normalizeUnit(match[2])
    const value = match[1].replace(',', '.')
    return { gb: Number(value) * UNIT_GB[unit], unlimited: false, value, unit }
}

export const parseDevices = (text: string): number | undefined => {
    const match =
        /(\d+)\s*(?:[a-zа-яё-]+\s+){0,2}?(?:подключ|устройств|девайс|device|connection|hwid)/i.exec(
            text
        )
    return match ? Number(match[1]) : undefined
}

const periodKey = (tariff: IPaymentTariff) => `${tariff.months}:${tariff.days ?? 0}`
const periodLength = (tariff: IPaymentTariff) => tariff.months * 31 + (tariff.days ?? 0)

/**
 * Sorts tariffs by period, then by price, groups them by period and derives
 * compact features (devices / traffic) from the free-text description.
 */
export const buildTariffGroups = (tariffs: IPaymentTariff[]): IFrostTariffGroup[] => {
    const parsed = tariffs.map((tariff, index) => {
        const text = `${tariff.description ?? ''} ${tariff.name ?? ''}`
        return {
            index,
            tariff,
            devices: parseDevices(tariff.description ?? '') ?? parseDevices(text),
            traffic: parseTraffic(tariff.description ?? '') ?? parseTraffic(text),
            boosted: false,
            devicesBoosted: false
        } satisfies IFrostTariff
    })

    const sizes = parsed.flatMap((item) => (item.traffic ? [item.traffic.gb] : []))
    const baseTraffic = sizes.length ? Math.min(...sizes) : 0
    const hasTiers = sizes.some((size) => size > baseTraffic)

    const deviceCounts = parsed.flatMap((item) =>
        item.devices === undefined ? [] : [item.devices]
    )
    const baseDevices = deviceCounts.length ? Math.min(...deviceCounts) : 0

    const monthly = parsed.filter((item) => item.tariff.months === 1 && !item.tariff.days)
    const sameTier = (a: IFrostTariff, b: IFrostTariff) =>
        a.traffic?.gb === b.traffic?.gb && a.devices === b.devices

    const items: IFrostTariff[] = parsed.map((item) => {
        const { months, amount } = item.tariff
        const perMonth = months > 1 && !item.tariff.days ? Math.round(amount / months) : undefined
        const reference = perMonth
            ? monthly.find(
                (candidate) =>
                    candidate.tariff.currency === item.tariff.currency && sameTier(candidate, item)
            )
            : undefined
        const saving = reference
            ? Math.round((1 - amount / (reference.tariff.amount * months)) * 100)
            : 0

        return {
            ...item,
            boosted: hasTiers && !!item.traffic && item.traffic.gb > baseTraffic,
            devicesBoosted: item.devices !== undefined && item.devices > baseDevices,
            perMonth,
            savingPercent: saving >= 5 ? saving : undefined
        }
    })

    items.sort(
        (a, b) =>
            periodLength(a.tariff) - periodLength(b.tariff) ||
            a.tariff.amount - b.tariff.amount ||
            a.index - b.index
    )

    const groups: IFrostTariffGroup[] = []
    for (const item of items) {
        const key = periodKey(item.tariff)
        const last = groups[groups.length - 1]
        if (last?.key === key) last.items.push(item)
        else
            groups.push({
                key,
                months: item.tariff.months,
                days: item.tariff.days ?? 0,
                items: [item]
            })
    }
    return groups
}

export const formatTraffic = (traffic: IFrostTariffTraffic, ru: boolean) => {
    if (traffic.unlimited) return '∞'
    const units = ru ? { GB: 'ГБ', TB: 'ТБ', MB: 'МБ' } : { GB: 'GB', TB: 'TB', MB: 'MB' }
    return `${traffic.value} ${traffic.unit ? units[traffic.unit] : ''}`.trim()
}

export const formatPeriod = (months: number, days: number, ru: boolean, short = false) => {
    const count = months > 0 ? months : days
    const rule = new Intl.PluralRules(ru ? 'ru-RU' : 'en-US').select(count)
    if (short) {
        if (months > 0) return `${count} ${ru ? 'мес.' : 'mo.'}`
        if (ru) return `${count} дн.`
        return `${count} ${rule === 'one' ? 'day' : 'days'}`
    }
    const forms: Record<string, Partial<Record<Intl.LDMLPluralRule, string>>> = ru
        ? {
            months: { one: 'месяц', few: 'месяца', many: 'месяцев', other: 'месяца' },
            days: { one: 'день', few: 'дня', many: 'дней', other: 'дня' }
        }
        : {
            months: { one: 'month', other: 'months' },
            days: { one: 'day', other: 'days' }
        }
    const set = forms[months > 0 ? 'months' : 'days']
    return `${count} ${set[rule] ?? set.other}`
}
