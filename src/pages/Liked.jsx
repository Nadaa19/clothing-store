import React, { useEffect, useState } from "react"
import { useWishlistStore } from "../store/wishlistStore"
import { useCartStore } from "../store/cartStore"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { FaHeart } from "react-icons/fa"

export default function Liked() {

  const { getUserWishlist, removeFromWishlist, clearWishlist } = useWishlistStore()
  const addToCart = useCartStore(s => s.addToCart)
  const navigate = useNavigate()

  const wishlist = getUserWishlist()

  const [loading, setLoading] = useState(true)
  const [removedId, setRemovedId] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const handleAddToCart = (product) => {
    addToCart(product)
    handleRemove(product.id)
  }

  const handleRemove = (id) => {
    setRemovedId(id)
    setTimeout(() => {
      removeFromWishlist(id)
      setRemovedId(null)
    }, 400)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-12 flex flex-col gap-6">
        {[1,2,3].map(i => (
          <div key={i} className="bg-white rounded-2xl shadow-md p-5 flex gap-6 animate-pulse">
            <div className="w-32 h-32 bg-gray-200 rounded-xl" />
            <div className="flex-1 flex flex-col gap-4">
              <div className="h-4 bg-gray-200 w-1/2 rounded" />
              <div className="h-4 bg-gray-200 w-1/3 rounded" />
              <div className="h-10 bg-gray-200 w-1/4 rounded-full mt-4" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <h2 className="text-2xl font-semibold text-(--brown-color)">
          Your wishlist is empty
        </h2>

        <button
          onClick={() => navigate("/shop")}
          className="bg-(--main-color) cursor-pointer text-white px-7 py-3 rounded-full hover:scale-105 transition"
        >
          Start Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 py-12">

      {/* header */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-(--brown-color)">
          My Wishlist
        </h2>

        <button
          onClick={clearWishlist}
          className="bg-red-800 cursor-pointer text-white px-6 py-2.5 rounded-full hover:scale-105 transition"
        >
          Remove All
        </button>
      </div>

      {/* cards */}
      <div className="flex flex-col gap-6">

        <AnimatePresence>
          {wishlist.map(product => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 120 }}
              transition={{ duration: .5 }}
              viewport={{ once: true }}
              className="flex items-center gap-6 bg-white p-5 rounded-2xl shadow-md hover:shadow-xl border border-gray-100"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-32 h-32 object-cover hover:scale-105 transition"
                />
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {product.title}
                </h3>

                <p className="text-(--main-color) font-bold text-lg mt-1">
                  ${product.price}
                </p>
              </div>

              <div className="flex gap-3 items-center">

                <button
                  onClick={() => handleAddToCart(product)}
                  className="bg-(--main-color) cursor-pointer text-white px-5 py-2.5 rounded-full hover:scale-105 hover:bg-(--green-color)"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="border border-(--main-color) cursor-pointer text-(--main-color) px-5 py-2.5 rounded-full hover:bg-(--main-color) hover:text-white"
                >
                  View
                </button>

                <motion.button
                  onClick={() => handleRemove(product.id)}
                  animate={
                    removedId === product.id
                      ? { scale: [1, 1.4, 0], rotate: 20 }
                      : { scale: 1 }
                  }
                  transition={{ duration: .4 }}
                  className="text-red-800 text-xl cursor-pointer"
                >
                  <FaHeart />
                </motion.button>

              </div>
            </motion.div>
          ))}
        </AnimatePresence>

      </div>
    </div>
  )
}
