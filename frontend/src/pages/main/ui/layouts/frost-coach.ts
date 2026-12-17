import { useCallback, useEffect, useState } from 'react'

export type TFrostCoachStep = 'connect' | 'download' | null

const STORAGE_KEY = 'frost-coach-done'
const START_DELAY_MS = 2000
const DOWNLOAD_TIP_MS = 2000

const isDone = () => {
    try {
        return window.localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
        return false
    }
}

/**
 * First-visit hints: "download here" over the download button, then
 * "after installing, tap here" over the connect button. Shown until the user
 * taps connect once (remembered in localStorage).
 */
export const useFrostCoach = ({ enabled, hasDownload }: { enabled: boolean; hasDownload: boolean }) => {
    const [step, setStep] = useState<TFrostCoachStep>(null)
    const [done, setDone] = useState(isDone)
    const active = enabled && !done

    useEffect(() => {
        if (!active) {
            setStep(null)
            return undefined
        }
        const timers: ReturnType<typeof setTimeout>[] = []
        if (hasDownload) {
            timers.push(setTimeout(() => setStep('download'), START_DELAY_MS))
            timers.push(setTimeout(() => setStep('connect'), START_DELAY_MS + DOWNLOAD_TIP_MS))
        } else {
            timers.push(setTimeout(() => setStep('connect'), START_DELAY_MS))
        }
        return () => timers.forEach(clearTimeout)
    }, [active, hasDownload])

    const complete = useCallback(() => {
        setDone(true)
        setStep(null)
        try {
            window.localStorage.setItem(STORAGE_KEY, '1')
        } catch {
            /* storage unavailable: hint simply shows again next visit */
        }
    }, [])

    return { step, complete }
}
