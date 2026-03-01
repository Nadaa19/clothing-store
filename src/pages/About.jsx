import React from "react";
import { motion } from "framer-motion";
import img1 from '../assets/images/new3.jpg'
import img2 from '../assets/images/new1.jpg'
import img3 from '../assets/images/h1.jpg'
import img4 from '../assets/images/h2.jpg'
import img5 from '../assets/images/h3.jpg'
import img6 from '../assets/images/h4.jpg'
import img7 from '../assets/images/h5.jpg'
import img8 from '../assets/images/h6.jpg'
import img9 from '../assets/images/y5.jpg'
import img10 from '../assets/images/y2.jpg'
import img11 from '../assets/images/y4.jpg'





export default function AboutExtended() {
  const images = [img3, img4, img5, img6, img7, img8]
  const image = [img9, img10, img11]


  return (
    <div className="bg-white text-gray-800 overflow-hidden">
      {/* ================= HERO CINEMATIC ================= */}
      <section className="relative h-screen overflow-hidden">
        {" "}
        
        <motion.div
          initial={{ scale: 1.2 }}
          
          animate={{ scale: 1 }}
          transition={{ duration: 6 }}
          className="absolute left-0 top-0 w-1/2 h-full"
        >
          {" "}
          <img
            src={img1}
            className="w-full h-full object-cover"
          />{" "}
        </motion.div>{" "}
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6 }}
          className="absolute right-0 top-0 w-1/2 h-full"
        >
          <img
            src={img2}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />{" "}
        <div className="absolute -top-40 left-1/2 w-175 h-175 bg-(--main-color)/30 blur-[160px] rounded-full" />{" "}
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-7xl md:text-8xl font-bold mb-6"
          >
            {" "}
            Fashion{" "}
            <span className="block text-(--white-color)">
              Without Rules
            </span>{" "}
          </motion.h1>{" "}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="max-w-xl text-gray-200 mb-10"
          >
            {" "}
            A brand built for men & women who express themselves through
            style.{" "}
          </motion.p>{" "}
         
        </div>{" "}
      </section>
      {/* ================= STORY ================= */}
      <section className="px-6 md:px-14 lg:px-24 py-24">
        {" "}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto text-center"
        >
          {" "}
          <h2 className="text-4xl font-bold mb-6 text-(--brown-color)">
            {" "}
            Our Story{" "}
          </h2>{" "}
          <p className="text-lg text-gray-600 leading-8">
            {" "}
            We started with a simple idea — create clothing that feels
            different. Not fast fashion. Not basic fashion. Real style. Designed
            for movement, personality, and confidence.{" "}
          </p>{" "}
        </motion.div>{" "}
      </section>{" "}
     
    
      {/* ================= VALUES ================= */}{" "}
      <section className="px-6 md:px-14 lg:px-24 py-24 bg-gray-50">
        {" "}
        <h2 className="text-4xl font-bold text-center mb-16 text-(--green-color)">
          {" "}
          What We Believe In{" "}
        </h2>{" "}
        <div className="grid md:grid-cols-3 gap-12 ">
          {" "}
          {[
            {
              title: "Authenticity",
              text: "Clothes that reflect your identity.",
            },
            {
              title: "Confidence",
              text: "Style that makes you feel powerful.",
            },
            { title: "Quality", text: "Every detail matters." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition"
            >
              {" "}
              <h3 className="text-2xl font-semibold mb-4 text-(--green-color)">
                {" "}
                {item.title}{" "}
              </h3>{" "}
              <p className="text-gray-600">{item.text}</p>{" "}
            </motion.div>
          ))}{" "}
        </div>{" "}
      </section>
      {/* ================= FASHION GALLERY ================= */}
      <section className="py-32 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-16 text-(--brown-color)">
          Lookbook
        </h2>
       <div className="grid md:grid-cols-3 gap-12 px-6 md:px-14 lg:px-40">
  {images.map((img, i) => (
    <motion.img
      key={i}
      src={img}
      alt={`img${i}`}
      className="w-full h-96 object-cover cursor-pointer rounded-2xl shadow-lg hover:scale-105 transition-transform"
      whileHover={{ scale: 1.08, rotate: 1 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: i * 0.05 }}
    />
  ))}
</div>

      </section>
      {/* ================= ANIMATED STATS ================= */}
      <section className="py-20 bg-(--green-color) text-white text-center">
        <h2 className="text-3xl font-bold mb-16">By The Numbers</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { number: "100+", text: "Collections" },
            { number: "50K+", text: "Happy Customers" },
            { number: "10", text: "Years of Excellence" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.3 }}
              className="flex flex-col items-center"
            >
              <span className="text-6xl font-extrabold">{stat.number}</span>
              <p className="text-xl">{stat.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= TESTIMONIALS ================= */}
      <section className="py-32 bg-white">
        <h2 className="text-4xl font-bold text-center mb-16 text-(--brown-color)">
          What Our Customers Say
        </h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 px-6 md:px-14">
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: i * 0.2 }}
              className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <p className="text-gray-600 mb-4">
                "This brand transformed my wardrobe! Stylish, comfortable, and
                high-quality."
              </p>
              <p className="font-semibold text-(--brown-color)">
                Customer {i + 1}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
  
      <section className="overflow-hidden py-12 bg-black text-white">
        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="whitespace-nowrap text-2xl font-bold flex gap-16"
        >
          <span>NEW COLLECTION</span>
          <span>STYLE WITHOUT LIMITS</span>
          <span>FASHION IDENTITY</span>
          <span>MEN & WOMEN</span>
          <span>NEW COLLECTION</span>
        </motion.div>
      </section>
      <section className="py-32 bg-white relative overflow-hidden">
        <h2 className="text-4xl font-bold text-center mb-20 text-(--brown-color)">
          Featured Pieces
        </h2>
<div className="grid md:grid-cols-3 gap-16 px-6 md:px-14 lg:px-24">
  {image.map((img, i) => (
    <motion.div
      key={i}
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="bg-gray-100 rounded-3xl p-6 shadow-xl hover:scale-105 transition"
    >
      <img src={img} className="rounded-2xl mb-4" />
      <h4 className="font-semibold text-lg">Premium Outfit</h4>
      <p className="text-gray-500">Modern street fashion.</p>
    </motion.div>
  ))}
</div>

      </section>

      <section className="py-16 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-20 text-(--brown-color)">
          Our Journey
        </h2>

        <div className="max-w-4xl mx-auto space-y-16">
          {[
            { year: "2018", text: "Brand founded" },
            { year: "2020", text: "First global drop" },
            { year: "2023", text: "Expanded to men & women" },
            { year: "2025", text: "Fashion innovation era" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-6"
            >
              <div className="text-3xl font-bold text-(--main-color)">
                {item.year}
              </div>
              <p className="text-gray-600 text-lg">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <section className="relative py-30 bg-black text-white overflow-hidden">
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-[120px] font-extrabold text-(--green-color) text-center opacity-10"
        >
          FASHION
        </motion.h1>

        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-3xl font-semibold">
            Designed to be seen. Built to be remembered.
          </p>
        </div>
      </section>
 
    
      <section className="py-32 bg-black text-white">
        <h2 className="text-4xl text-center mb-16 font-bold">
          Why We’re Different
        </h2>

        <div className="grid md:grid-cols-3 gap-10 px-6 md:px-14">
          {["Design", "Innovation", "Experience"].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur relative"
            >
              <div className="absolute inset-0 bg-(--main-color)/20 blur-[80px] opacity-0 hover:opacity-100 transition" />
              <h3 className="text-2xl font-semibold mb-4">{item}</h3>
              <p className="text-gray-300">
                A modern fashion experience built for the new generation.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
