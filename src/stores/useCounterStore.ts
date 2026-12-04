import { create } from "zustand";

type CounterStore = {
    count: number
    increment: () => void
    decrement: () => void
    reset: () => void

    profile: {
        name: string
        city: string
    }

    setName: (name: string) => void
    setCity: (city: string) => void

    favoriteIds: number[]
    addFavorite: (productId: number) => void
    removeFavorite: (productId: number) => void
    clearFavorites: () => void
}

// Store ở cấp module: các component dùng chung một instance.
export const useCounterStore = create<CounterStore>()((set) => ({
    count: 0,

    increment: () => {
        set((state) => ({
            count: state.count + 1,
        }))
    },

    decrement: () => {
        set((state) => ({
            count: state.count - 1,
        }))
    },

    reset: () => {
        set({ count: 0 })
    },

    profile: {
        name: 'An',
        city: 'Hà Nội',
    },


    // set chỉ merge cấp ngoài; sao chép profile để không mất city.
    setName: (name) => {
        set((state) => ({
            profile: {
            ...state.profile,
            name,
            },
        }))
    },

    setCity: (city) => {
        set((state) => ({
            profile: {
            ...state.profile,
            city,
            },
        }))
    },

    favoriteIds: [],

    // Trả state cũ nếu ID đã có; tránh tạo array mới không cần thiết.
    addFavorite: (productId) => {
        set((state) => {
            if (state.favoriteIds.includes(productId)) {
                return state
            }

            return {
                favoriteIds: [...state.favoriteIds, productId],
            } 
        })
    },

    removeFavorite: (productId) => {
        set((state) => ({
                favoriteIds: state.favoriteIds.filter(
                    (id) => id !== productId,
                ),
            })
        )
    },

    clearFavorites: () => {
        set({ favoriteIds: [] })
    }
}))