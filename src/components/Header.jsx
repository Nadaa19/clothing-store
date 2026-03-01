import img1 from '../assets/images/female.jpg'
import img2 from '../assets/images/male.jpg'
import img3 from '../assets/images/div1.jpg'
import img4 from '../assets/images/div2.jpg'
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";


export default function Header() {
    const navigate = useNavigate();
  return (
    <>
     <div className='bg-(--white-color) h-80 mx-auto flex flex-col items-center justify-center px-10'>
      <p className='text-4xl text-(--brown-color)'>Sustainable. Beautiful. Ethical.</p>
      <button 
      onClick={()=>navigate('/shop')}
      className='bg-(--brown-color) text-(--white-color) px-5 py-2 mt-10 rounded-md text-lg font-medium hover:bg-(--white-color) hover:text-(--brown-color) border border-(--brown-color) cursor-pointer transition-colors duration-300'>
        Shop Now
      </button>
    
    </div>
     <div className='flex'>
        <div className='flex flex-col justify-center items-center'>
            <div className='overflow-hidden'>
            <img className='hover:scale-110 object-cover size-full cursor-pointer transition-transform duration-400' src={img1} alt="Female model" />
            </div>
            
                <button onClick={()=>navigate('/women')} className='text-xl mt-3.5 cursor-pointer hover:text-yellow-900'>Shop Women</button>
            
            
        
        </div>
        <div className='flex flex-col justify-center items-center'>
            <div className='overflow-hidden'>
            <img className='hover:scale-110 object-cover size-full cursor-pointer transition-transform duration-400' src={img2} alt="Male model" />
            </div>
            
                <button onClick={()=>navigate('/men')} className='text-xl mt-3.5 cursor-pointer hover:text-yellow-900'>Shop Men</button>
        
        </div>
      </div>
        <div className="grid md:grid-cols-3 gap-6 mt-60">

      <motion.div
        initial={{ opacity: 0, x: -100}}
        whileInView={{ opacity: 1, x: 250 }}
        transition={{ duration: 1.8 }}
        viewport={{ once: true }}
        className="overflow-hidden"
      >
        <img src={img3} />
      </motion.div>

     
      <motion.div
        initial={{ opacity: 0,y: 300}}
        whileInView={{ opacity: 1, y: 200 ,x: 200}}
        transition={{ duration: 1.8 }}
        viewport={{ once: true }}
        className="overflow-hidden"
      >
        <img src={img4}   />
      </motion.div>
       <motion.div
        initial={{ opacity: 0,y: -150}}
        whileInView={{ opacity: 1, y: -150 ,x: -400}}
        transition={{ duration: 1.8 }}
        viewport={{ once: true }}
        className="overflow-hidden"
      >
        <div className='w-90 h-100 p-5 bg-(--main-color)  flex flex-col justify-center items-center'>
            <p className="text-center text-(--white-color) font-light">Shop stylish clothes online with affordable prices, fast delivery, high quality fabrics, trendy designs, and easy returns for the best shopping experience.</p>
        </div>
      </motion.div>

      

    </div>

    </>
   
  )
}
