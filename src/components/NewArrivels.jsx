import React from 'react'
import img1 from '../assets/images/new1.jpg'
import img2 from '../assets/images/new2.jpg'
import img3 from '../assets/images/new3.jpg'


export default function NewArrivels() {
  return (
    <div className='bg-(--white-color) pb-10'>
      <div >
        <p className='pt-12 text-3xl text-center font-normal text-(--brown-color) mt-25  '>New Arrivels</p>
      </div>


    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 p-6 mt-4">
  
  <div className="overflow-hidden">
    <div className='transition duration-300 hover:-translate-y-7.5 '>
    <img
      src={img1}
      alt="img1"
      className="w-full h-full object-cover  transition duration-300"
    />
    </div>
    <p className='text-center mt-5 font-normal text-2xl'>Essential Cotton Blazer</p>
  </div>

 <div className="overflow-hidden">
    <div className='transition duration-300 hover:-translate-y-7.5 '>
    <img
      src={img2}
      alt="img2"
      className="w-full h-full object-cover "
    />
    </div>
    <p className='text-center mt-5 font-normal text-2xl'>Cotton Squareneck Cami</p>
  </div>
 <div className="overflow-hidden">
    <div className='transition duration-300 hover:-translate-y-7.5 '>
    <img
      src={img3}
      alt="img3"
      className="w-full h-full object-cover"
    />
    </div>
    <p className='text-center mt-5 font-normal text-2xl'>Organic Linen Maxi Dress</p>
  </div>

</div>

    </div>
  )
}
