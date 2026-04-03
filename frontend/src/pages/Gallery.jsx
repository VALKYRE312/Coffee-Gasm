import React, { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";


export default function Gallery() {
  

  const galleryImages = Array.from({ length: 23 }, (_, i) => `gallery${i + 1}.jpg`);



  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section
        className="relative h-screen bg-fixed bg-center bg-cover flex items-center justify-center"
        style={{ backgroundImage: "url('/images/back.jpg')" }}
      >
        <div className="bg-black bg-opacity-10 p-10 rounded-xl text-center">
          <h1
            className="text-8xl md:text-9xl font-bold text-white tracking-wide"
            style={{
              fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
              color: "rgba(154, 141, 147, 1)",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            Our Coffee Moments
          </h1>
        </div>
      </section>

 


      {/* Gallery Section */}
      <section className=" relative bg-[#fff6ef] py-20 px-6" >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
{galleryImages.map((img, i) => (
  <motion.div
    key={i}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.2 }}
    transition={{ duration: 0.8, delay: i * 0.05 }}
  >
    <img
      src={`/images/${img}`}
      alt={`Coffee moment ${i + 1}`}
      className="w-full h-64 object-cover rounded-xl shadow-xl hover:scale-105 transition-transform duration-500"
    />
  </motion.div>
))}

        </div>
      </section>

      {/* Our Family Section */}
      <section className="bg-white py-24 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-[#3b200c] mb-12" >
          Our Family
        </h2>
        <div className="flex flex-wrap justify-center gap-10 max-w-5xl mx-auto">
          {["chef1.jpg", "chef2.jpg", "chef3.jpg", "chef4.jpg", "chef5.jpg"].map((chef, i) => (
<motion.div
  key={i}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{ duration: 0.8, delay: i * 0.1 }}
  className="flex flex-col items-center"
>
      <img
      src={`/images/${chef}`}
      alt={`Chef ${i + 1}`}
      className="w-40 h-40 md:w-52 md:h-52 object-cover rounded-full shadow-lg mb-3"
    />
    <p className="text-[#5a4635] font-semibold">Chef {i + 1}</p>

</motion.div>

          ))}
        </div>
      </section>
    </div>
  );
}
