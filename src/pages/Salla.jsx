import React from "react"
import { useCartStore } from "../store/cartStore"

export default function Salla() {

  const {
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
    getUserCart
  } = useCartStore()

  const cart = getUserCart()

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  if (cart.length === 0) {
    return (
      <div className="text-center mt-32 mb-30">
        <h2 className="text-3xl text-(--brown-color) mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 ">Add products to see them here</p>
      </div>
    )
  }

  return (
    <div className="p-10">

      <h1 className="text-4xl text-center text-(--brown-color) mb-10">
        Shopping Cart
      </h1>

      <div className="grid lg:grid-cols-3 gap-10">

        {/* products */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {cart.map(item => (
            <div
              key={item.id}
              className="flex gap-6 items-center border border-gray-200 rounded-xl p-5 shadow-sm"
            >

              <img
                src={item.thumbnail || item.images?.[0]}
                className="w-28 h-28 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-gray-500">${item.price}</p>

                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-3 py-1 border rounded cursor-pointer"
                  >-</button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="px-3 py-1 border rounded cursor-pointer"
                  >+</button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 mt-3 cursor-pointer"
                >
                  Remove
                </button>
              </div>

            </div>
          ))}

        </div>

        {/* summary */}
        <div className="border border-gray-200 rounded-xl p-6 shadow-sm h-fit">

          <h2 className="text-2xl mb-6 text-(--brown-color)">Summary</h2>

          <div className="flex justify-between mb-4">
            <p>Total Items</p>
            <p>{cart.length}</p>
          </div>

          <div className="flex justify-between mb-6">
            <p>Total Price</p>
            <p className="font-bold text-(--main-color)">
              ${totalPrice.toFixed(2)}
            </p>
          </div>

          <button className="w-full bg-(--main-color) cursor-pointer text-white py-3 rounded-lg hover:bg-(--green-color)">
            Checkout
          </button>

          <button
            onClick={clearCart}
            className="w-full mt-3 border py-3 rounded-lg cursor-pointer"
          >
            Clear Cart
          </button>

        </div>

      </div>

    </div>
  )
}
