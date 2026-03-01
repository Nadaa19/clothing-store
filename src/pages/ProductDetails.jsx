import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useNavigate } from 'react-router-dom'


export default function ProductDetails() {
    const navigate = useNavigate()
const addToCart = useCartStore(state => state.addToCart)
const addToWishlist = useWishlistStore(state => state.addToWishlist)

    
    const [reviews, setReviews] = useState([])
const [showReviewForm, setShowReviewForm] = useState(false)
const [newComment, setNewComment] = useState("")
const [newRating, setNewRating] = useState(0)


  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const [quantity, setQuantity] = useState(1)
  const [mainImage, setMainImage] = useState(null)

  async function getProductDetails() {
    try {
      setLoading(true)
      const { data } = await axios.get(`https://dummyjson.com/products/${id}`)
      setProduct(data)
     
setReviews(data.reviews)

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  function handleAddReview() {
  if (!newComment || newRating === 0) return

  const newReviewObj = {
    reviewerName: "You",
    comment: newComment,
    rating: newRating,
    date: new Date().toISOString()
  }

  setReviews([newReviewObj, ...reviews])
  setNewComment("")
  setNewRating(0)
  setShowReviewForm(false)
}


  useEffect(() => {
    getProductDetails()
  }, [id])

  useEffect(() => {
    if (product?.images?.length) {
      setMainImage(product.images[0])
    }
  }, [product])

  function increaseQty() {
    setQuantity(prev => prev + 1)
  }

  function decreaseQty() {
    if (quantity > 1) {
      setQuantity(prev => prev - 1)
    }
  }

  if (loading) {
    return (
      <div className="p-10 grid md:grid-cols-2 gap-10">
        <Skeleton height={400} />
        <div>
          <Skeleton height={40} />
          <Skeleton height={20} className="mt-3" />
          <Skeleton height={20} className="mt-3" />
          <Skeleton height={20} className="mt-3" />
        </div>
      </div>
    )
  }

  return (
    <div className="p-5">

      <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center">

        {/* images */}
        <div className='ms-4'>
          <img
            src={mainImage}
            alt={product.title}
            className="w-xl rounded-xl shadow mt-20"
          />

          <div className="flex gap-3 mt-4">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImage(img)}
                className={`w-24 h-24 object-cover border rounded cursor-pointer transition
                  ${mainImage === img ? "border-(--main-color)" : "border-gray-300"}
                `}
              />
            ))}
          </div>
        </div>

        {/* info */}
        <div className='flex flex-col gap-3 p-5 w-xl'>

          <h1 className="text-3xl font-normal text-(--brown-color)">
            {product.title}
          </h1>

          <p className=" text-gray-500 mt-12">{product.description}</p>

          <p className="text-2xl text-(--main-color) font-bold mt-5">
            ${product.price}
          </p>

          <p className="mt-2">Discount: {product.discountPercentage}%</p>
          <p>Rating: {product.rating} ⭐</p>

          <div className="mt-4">
            <p>Brand: {product.brand}</p>
            <p>Category: {product.category}</p>
          </div>

          <div className="mt-4">
            <p>Weight: {product.weight}</p>
            <p>
              Dimensions: {product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth}
            </p>
          </div>

          <div className="mt-4">
            <p>Shipping: {product.shippingInformation}</p>
            <p>Warranty: {product.warrantyInformation}</p>
            <p>Return Policy: {product.returnPolicy}</p>
          </div>

          {/* quantity */}
          <div className="flex items-center gap-4 mt-6">

            <button
              onClick={decreaseQty}
              className="px-3 py-1 bg-(--green-color) text-(--white-color) rounded text-xl cursor-pointer"
            >
              -
            </button>

            <span className="text-lg font-semibold">{quantity}</span>

            <button
              onClick={increaseQty}
              className="px-3 py-1 bg-(--green-color) text-(--white-color) rounded text-xl cursor-pointer"
            >
              +
            </button>

          </div>

          <button
  onClick={() => {
    addToCart(product)  
    setIsModalOpen(false) 
  }}
  className="mt-6 w-full cursor-pointer bg-(--main-color) text-white py-3 rounded-lg hover:bg-(--green-color) transition"
>
  Add To Cart
</button>

          <button
  onClick={() => addToWishlist(product, navigate)}
  className=" w-full cursor-pointer bg-(--main-color) text-white py-3 rounded-lg hover:bg-(--green-color)"
>
  Add To Favourite
</button>

        </div>

      </div>

      {/* reviews */}
<div className="mt-20 max-w-5xl mx-auto">

  {/* average rating */}
  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mb-10">

    <h2 className="text-3xl font-semibold text-(--brown-color) mb-6">
      Customer Reviews
    </h2>

    <div className="flex items-center justify-between flex-wrap gap-6">

      {/* average score */}
      <div className="flex items-center gap-4">
        <div className="text-5xl font-bold text-(--main-color)">
          {product.rating}
        </div>

        <div>
          <div className="flex text-yellow-500 text-xl">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i}>
                {i < Math.round(product.rating) ? "★" : "☆"}
              </span>
            ))}
          </div>

          <p className="text-gray-500 text-sm mt-1">
            Based on {reviews.length} reviews
          </p>
        </div>
      </div>

      {/* add review button */}
      <button
        onClick={() => setShowReviewForm(!showReviewForm)}
        className="bg-(--main-color) cursor-pointer text-white px-6 py-2 rounded-lg hover:bg-(--green-color) transition"
      >
        Write a Review
      </button>

    </div>

    {/* review form */}
    {showReviewForm && (
      <div className="mt-8 border-t pt-6">

        <h3 className="text-xl font-semibold mb-4 text-(--brown-color)">
          Add Your Review
        </h3>

        {/* rating select */}
        <div className="mb-4">
          <p className="mb-2 text-gray-600">Your Rating</p>
          <div className="flex gap-2 text-2xl cursor-pointer">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                onClick={() => setNewRating(i + 1)}
                className={i < newRating ? "text-yellow-500" : "text-gray-300"}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        {/* comment */}
        <textarea
          placeholder="Write your review..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="w-full border rounded-lg p-3 outline-none focus:border-(--main-color)"
          rows="4"
        />

        <button
          onClick={handleAddReview}
          className="mt-4 bg-(--main-color) cursor-pointer text-white px-6 py-2 rounded-lg hover:bg-(--green-color) transition"
        >
          Submit Review
        </button>

      </div>
    )}

  </div>

  {/* reviews list */}
  <div className="flex flex-col gap-6">

    {reviews.map((rev, index) => (
      <div
        key={index}
        className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
      >

        <div className="flex items-center justify-between mb-4">

          <div className="flex items-center gap-4">

            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-200 text-lg font-bold text-gray-600">
              {rev.reviewerName.charAt(0)}
            </div>

            <div>
              <p className="font-semibold text-(--brown-color)">
                {rev.reviewerName}
              </p>

              <p className="text-sm text-gray-400">
                {new Date(rev.date).toLocaleDateString()}
              </p>
            </div>

          </div>

          <div className="flex gap-1 text-yellow-500 text-lg">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i}>
                {i < rev.rating ? "★" : "☆"}
              </span>
            ))}
          </div>

        </div>

        <p className="text-gray-600 leading-relaxed">
          {rev.comment}
        </p>

      </div>
    ))}

  </div>

</div>



    </div>
  )
}
