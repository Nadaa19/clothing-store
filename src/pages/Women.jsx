import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { HiArrowNarrowRight } from "react-icons/hi";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';

export default function Women() {
  const addToCart = useCartStore(state => state.addToCart)
  const addToWishlist = useWishlistStore(state => state.addToWishlist)



  const navigate=useNavigate()

  const womenDressApi ='https://dummyjson.com/products/category/womens-dresses'
  const womenjewelleryApi ='https://dummyjson.com/products/category/womens-jewellery'
  const womenShoesApi ='https://dummyjson.com/products/category/womens-shoes'
  const womenWatchApi ='https://dummyjson.com/products/category/womens-watches'
  const womenBagsApi ='https://dummyjson.com/products/category/womens-bags'

  const [loading, setLoading] = useState(true)

  const [womenDressData, setWomenDressData] = useState([])
  const [womenJewelleryData, setWomenJewelleryData] = useState([])
  const [womenShoesData, setWomenShoesData] = useState([])
  const [womenWatchData, setWomenWatchData] = useState([])
  const [womenBagsData, setWomenBagsData] = useState([])

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleView(product) {
    setSelectedProduct(product);
    setIsModalOpen(true);
  }

  async function getWomenData(){
    setLoading(true)

    const { data } = await axios.get(womenDressApi)
    const { data: jewelleryData } = await axios.get(womenjewelleryApi)
    const { data: shoesData } = await axios.get(womenShoesApi)
    const { data: watchData } = await axios.get(womenWatchApi)
    const { data: bagsData } = await axios.get(womenBagsApi)

    setWomenDressData(data.products)
    setWomenJewelleryData(jewelleryData.products)
    setWomenShoesData(shoesData.products)
    setWomenWatchData(watchData.products)
    setWomenBagsData(bagsData.products)

    setLoading(false)
  }

  useEffect(() => {
    getWomenData()
  }, [])

  // skeleton card component
  const SkeletonCard = () => (
    <div className='border border-(--green-color) rounded-lg overflow-hidden shadow-md p-4'>
      <Skeleton height={300} />
      <Skeleton className="mt-4" height={20} />
      <Skeleton className="mt-2" height={20} width={80} />
    </div>
  )

  const renderSection = (title, data) => (
    <>
      <div className='mt-10 ml-10 '>
        <p className='text-2xl '>{title}</p>
      </div>

      <div className='grid m-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-7 p-6 mt-4'>

        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          : data?.map((item) => (
            <div
              key={item.id}
              className='border border-(--green-color) rounded-lg overflow-hidden shadow-md cursor-pointer transition-transform duration-300 '
            >
              <div className='w-full h-80 overflow-hidden relative group'>

                <img
                  src={item.images[0]}
                  alt={item.title}
                  className='w-full h-full p-3 object-cover absolute top-0 left-0 transition-opacity duration-500 group-hover:opacity-0'
                />

                <img
                  src={item.images[1] || item.images[0]}
                  alt={item.title}
                  className='w-full h-full p-3 object-cover absolute top-0 left-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100'
                />

                <div className='absolute bottom-0 inset-0 flex items-end justify-center opacity-0 group-hover:opacity-100 transition duration-300'>
                  <button
                    onClick={() => handleView(item)}
                    className='w-full cursor-pointer bg-(--main-color) text-white text-sm font-light px-6 py-1 shadow hover:bg-(--green-color) transition duration-300'>
                    Quick View
                  </button>
                </div>
              </div>

              <div className='p-4'>
                <h2 className='text-lg font-semibold text-(--brown-color)'>{item.title}</h2>
                <p className='text-gray-600 mt-2'>${item.price}</p>
              </div>
            </div>
          ))
        }

      </div>
    </>
  )

  return (
    <div>

      <div className='bg-(--white-color)'>
        <h1 className='p-6 text-4xl text-(--brown-color) text-center mt-10 font-normal'>
          Women's Collection
        </h1>
      </div>

      {renderSection("Women Dresses :", womenDressData)}
      {renderSection("Women Jewellery :", womenJewelleryData)}
      {renderSection("Women Shoes :", womenShoesData)}
      {renderSection("Women Watches :", womenWatchData)}
      {renderSection("Women Bags :", womenBagsData)}

      {isModalOpen && selectedProduct && (
        <div className="fixed cursor-default inset-0 z-50 bg-(br) flex items-center justify-center">
          <div className="bg-white flex items-center justify-center p-5 h-130 w-11/12 md:w-3/4 lg:w-1/2 rounded-xl shadow-lg overflow-hidden relative">

            <button
onClick={() =>   setIsModalOpen(false)}
              className="absolute cursor-pointer top-7 right-7 text-gray-500 hover:text-black font-bold text-2xl"
            >
              &times;
            </button>

            <div className="flex flex-col md:flex-row">

              <div className="md:w-1/2 h-80 md:h-auto">
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl text-(--brown-color) font-bold mb-2">{selectedProduct.title}</h2>
                  <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                  <p className="text-xl font-semibold text-(--main-color) mb-4">
                    ${selectedProduct.price}
                  </p>
                  <p className="text-sm text-gray-500">Brand: {selectedProduct.brand}</p>
                  <p className="text-sm text-gray-500">Category: {selectedProduct.category}</p>
                </div>
<div className='flex flex-col gap-2'>
                  <button
  onClick={() => {
    addToCart(selectedProduct )  
    setIsModalOpen(false) 
  }}
  className="mt-6 w-full cursor-pointer bg-(--main-color) text-white py-2 rounded-lg hover:bg-(--green-color) transition"
>
  Add To Cart
</button>

               <button
  onClick={() => {addToWishlist(selectedProduct, navigate)
    setIsModalOpen(false)}}
  className=" w-full cursor-pointer  bg-(--main-color) text-white py-2 rounded-lg hover:bg-(--green-color)"
>
  Add To Favourite
</button>
                </div>
               
                <Link to={`/product/${selectedProduct.id}`} className="mt-3 flex items-center text-(--main-color) font-light hover:text-(--green-color) transition">
                  More Details
                  <HiArrowNarrowRight className="ml-2" />
                </Link>

              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
