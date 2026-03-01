import { create } from "zustand"
import toast from "react-hot-toast"
import useAuth from "../zustand/authSlice"

export const useWishlistStore = create((set, get) => ({

  wishlist: [],

  addToWishlist: (product, navigate, closeModal) => {
    const user = useAuth.getState().user

    if (!user) {
      toast.error("Please login first")
      return
    }

    const exists = get().wishlist.find(
      item => item.id === product.id && item.userId === user.uid
    )

    if (exists) {
      toast("Product already in wishlist")
      return
    }

    set({
      wishlist: [
        ...get().wishlist,
        { ...product, userId: user.uid }
      ]
    })

    if (closeModal) closeModal()

    toast.success(
      <div className="flex flex-col gap-2">
        <span>{product.title} added to wishlist</span>
        <button
          onClick={() => navigate("/liked")}
          className="mt-1 bg-(--main-color) text-white px-3 py-1 rounded hover:bg-(--green-color)"
        >
          Open Wishlist
        </button>
      </div>
    )
  },

  removeFromWishlist: (id) => {
    const user = useAuth.getState().user

    set({
      wishlist: get().wishlist.filter(
        item => !(item.id === id && item.userId === user.uid)
      )
    })
  },

  clearWishlist: () => {
    const user = useAuth.getState().user

    set({
      wishlist: get().wishlist.filter(
        item => item.userId !== user.uid
      )
    })
  },

  getUserWishlist: () => {
    const user = useAuth.getState().user
    if (!user) return []

    return get().wishlist.filter(item => item.userId === user.uid)
  }

}))
