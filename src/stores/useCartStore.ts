import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

type CartStore = {
  cart: Record<number, number>
  addToCart: (productId: number) => void
  removeFromCart: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  )
}

function sanitizeCart(value: unknown): Record<number, number> {
  if (!isRecord(value)) {
    return {}
  }

  const validCart: Record<number, number> = {}

  for (const [key, quantity] of Object.entries(value)) {
    const productId = Number(key)

    if (
      Number.isSafeInteger(productId) &&
      productId > 0 &&
      typeof quantity === 'number' &&
      Number.isInteger(quantity) &&
      quantity >= 1 &&
      quantity <= 99
    ) {
      validCart[productId] = quantity
    }
  }

  return validCart
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: {},

      addToCart: (productId) => {
        set((state) => ({
          cart: {
            ...state.cart,
            [productId]: Math.min(
              (state.cart[productId] ?? 0) + 1,
              99,
            ),
          },
        }))
      },

      removeFromCart: (productId) => {
        set((state) => {
          const nextCart = { ...state.cart }

          delete nextCart[productId]

          return { cart: nextCart }
        })
      },

      updateQuantity: (productId, quantity) => {
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
          return
        }

        set((state) => {
          if (
            !Object.hasOwn(state.cart, productId) ||
            state.cart[productId] === quantity
          ) {
            return state
          }

          return {
            cart: {
              ...state.cart,
              [productId]: quantity,
            },
          }
        })
      },

      clearCart: () => {
        set({ cart: {} })
      },
    }),
    {
      name: 'nova-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
      }),
      merge: (persistedState, currentState) => {
        const savedCart = isRecord(persistedState)
          ? persistedState.cart
          : undefined

        return {
          ...currentState,
          cart: sanitizeCart(savedCart),
        }
      },
    },
  ),
)
