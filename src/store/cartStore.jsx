import { create } from "zustand"
import toast from "react-hot-toast"
import useAuth from "../zustand/authSlice"


export const useCartStore = create((set, get) => ({

  cart: [],

  addToCart: (product) => {
    const user = useAuth.getState().user
    if (!user) {
      toast.error("Please login first")
      return
    }

    const exists = get().cart.find(
      item => item.id === product.id && item.userId === user.uid
    )

    if (exists) {
      set({
        cart: get().cart.map(item =>
          item.id === product.id && item.userId === user.uid
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      })
    } else {
      set({
        cart: [
          ...get().cart,
          { ...product, quantity: 1, userId: user.uid }
        ]
      })
    }

    toast.success(`${product.title} added to cart!`)
  },

  removeFromCart: (id) => {
    const user = useAuth.getState().user
    set({
      cart: get().cart.filter(
        item => !(item.id === id && item.userId === user.uid)
      )
    })
  },

  increaseQty: (id) => {
    const user = useAuth.getState().user
    set({
      cart: get().cart.map(item =>
        item.id === id && item.userId === user.uid
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    })
  },

  decreaseQty: (id) => {
    const user = useAuth.getState().user
    set({
      cart: get().cart.map(item =>
        item.id === id && item.userId === user.uid && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    })
  },

  clearCart: () => {
    const user = useAuth.getState().user
    set({
      cart: get().cart.filter(item => item.userId !== user.uid)
    })
  },

  getUserCart: () => {
    const user = useAuth.getState().user
    if (!user) return []
    return get().cart.filter(item => item.userId === user.uid)
  }

}))
