import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HiArrowNarrowRight } from "react-icons/hi";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';


export default function Shop() {
const addToCart = useCartStore(state => state.addToCart)
const addToWishlist = useWishlistStore(state => state.addToWishlist)


  const navigate =useNavigate()
  const categoryApi ='https://dummyjson.com/products/categories'
  const [categories,setCategories]=useState([])
  const [categoriesFiltered,setCategoriesFiltered]=useState([])
  const [loading, setLoading] = useState(false)
  const [productsByCategory , setProductsByCategory]=useState([])
  const [activeCat, setActiveCat] = useState(null)
    const [selectedProduct, setSelectedProduct] = useState(null);
      const [isModalOpen, setIsModalOpen] = useState(false);
      function handleView(product) {
      setSelectedProduct(product);
      setIsModalOpen(true);
    }


  async function getCategory(){
    const {data} =await axios.get(categoryApi)
    setCategories(data)
    
    const filteredCategory = data.filter((item)=>item.name ==='Beauty' || item.name ==='Sunglasses' )
    setCategoriesFiltered(filteredCategory)

   
  }
  async function getProductByCategory(name){
  setLoading(true)
  const {data} = await axios.get(`https://dummyjson.com/products/category/${name}`)
  setProductsByCategory(data.products)
  setLoading(false)
}

useEffect(()=>{
  getCategory()
  getProductByCategory('beauty')
  setActiveCat('beauty')
},[])


  return (
    <div>
      <div className='bg-(--white-color)'>
      <h1 className='p-6 text-4xl text-(--brown-color) text-center mt-10 font-normal'>All Products</h1>
       </div>
       
         <div className='bg-(--white-color) mt-5 p-5 border-t border-b mb-5 flex gap-7 justify-start items-center'>
        <p className=''>Filter By Categorey : </p>
     <div className="flex gap-5 flex-wrap">
  {categoriesFiltered.map((cat) => (
    <button
  key={cat.id}
  onClick={() => {setActiveCat(cat.name); getProductByCategory(cat.name)}}
  className={`px-3 py-2 rounded-md cursor-pointer
    ${activeCat === cat.name ? "bg-(--green-color) text-white" : "hover:bg-gray-200"}
  `}
>
  {cat.name}
</button>

  ))}
</div>



      
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">


       {loading ? (
    Array.from({ length: 8 }).map((_, index) => (
      <div
        key={index}
        className="border border-(--green-color) rounded-lg overflow-hidden shadow-md p-4"
      >
        <Skeleton height={300} />
        <Skeleton className="mt-4" height={20} />
        <Skeleton className="mt-2" height={20} width={80} />

      </div>
    ))
  ) : (
    productsByCategory?.map((product) => (
      <div
        key={product.id}
      >
 <div
  key={product.id}
  className='border border-(--green-color) rounded-lg overflow-hidden shadow-md cursor-pointer transition-transform duration-300 '
>
  <div className='w-full h-80 overflow-hidden relative group'>

    {/* الصورة الأساسية */}
    <img
      src={product.images[0]}
      alt={product.title}
      className='w-full h-full p-5 object-cover absolute top-0 left-0 transition-opacity duration-500 group-hover:opacity-0'
    />

    <img
      src={product.images[1] || product.images[0]}
      alt={product.title}
      className='w-full h-full p-5 object-cover absolute top-0 left-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100'
    />

   
<div className='absolute bottom-0 inset-0 flex items-end justify-center  opacity-0 group-hover:opacity-100  transition duration-300'>
      <button onClick={()=>handleView(product)}
      className='w-full bg-(--main-color) text-white text-sm font-light px-6 py-1  shadow hover:bg-(--green-color)  hover:border-t hover:cursor-pointer transition duration-300'>
        Quick View
      </button>
    </div>
     
  </div>
   

  <div className='p-4'>
    <h2 className='text-lg font-semibold text-(--brown-color)'>{product.title}</h2>
    <p className='text-gray-600 mt-2'>${product.price}</p>
  </div>

  
</div>
      </div>
    ))
  )
  }
  
</div>
{isModalOpen && selectedProduct && (
        <div className="fixed cursor-default inset-0 z-50 bg-(br) flex items-center justify-center">
          <div className="bg-white flex items-center justify-center p-5 h-130 w-11/12 md:w-3/4 lg:w-1/2 rounded-xl shadow-lg overflow-hidden relative">

            {/* Close button */}
            <button
onClick={() => setIsModalOpen(false)}
              className="absolute cursor-pointer top-7 right-7 text-gray-500 hover:text-black font-bold text-2xl"
            >
              &times;
            </button>

            <div className="flex flex-col md:flex-row">
              {/* Product Image */}
              <div className="md:w-1/2 h-80 md:h-auto">
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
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
    addToCart(selectedProduct)  // 🔥 تضيف المنتج وتشغل toast
    setIsModalOpen(false) // 🔒 تغلق المودال
  }}
  className="mt-6 w-full cursor-pointer bg-(--main-color) text-white py-2 rounded-lg hover:bg-(--green-color) transition"
>
  Add To Cart
</button>

                <button
  onClick={() => {addToWishlist(selectedProduct, navigate)
    setIsModalOpen(false)
  }}
  className=" w-full cursor-pointer bg-(--main-color) text-white py-2 rounded-lg hover:bg-(--green-color)"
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
