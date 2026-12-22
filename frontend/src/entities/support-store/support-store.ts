import { create } from 'zustand'

export interface IOffer {
    text: string
    url: string
}

interface IState {
    offer: IOffer | null
    supportEmail: string
}

interface IActions {
    actions: {
        setOffer: (offer: IOffer) => void
        setSupportEmail: (email: string) => void
    }
}

const initialState: IState = {
    offer: null,
    supportEmail: ''
}

export const useSupportStore = create<IActions & IState>()((set) => ({
    ...initialState,
    actions: {
        setOffer: (offer: IOffer) => {
            set({ offer })
        },
        setSupportEmail: (email: string) => {
            set({ supportEmail: email })
        }
    }
}))

export const useSupportStoreActions = () => useSupportStore((store) => store.actions)

export const useSupportEmail = () => useSupportStore((state) => state.supportEmail)

export const useOffer = () => useSupportStore((state) => state.offer)
