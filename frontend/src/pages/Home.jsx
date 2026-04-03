import { useState } from "react"
import coffeeBeans from "@/assets/images/logo.png" // background image
import cookie from "@/assets/images/logo.png"
import coffeeCup from "@/assets/images/logo.png"
import coffeeBag from "@/assets/images/coffeeL.jpg"; 
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";





// 🌊 Import carousel images
import img1 from "@/assets/images/latte.jpg"
import img2 from "@/assets/images/latte2.jpg"
import img3 from "@/assets/images/bagel.jpg"
import img4 from "@/assets/images/bread-strip.jpg"
import img5 from "@/assets/images/avocado_toast.jpg"
import img6 from "@/assets/images/croissant.jpg"
import img7 from "@/assets/images/espresso.jpg"
import img8 from "@/assets/images/mocha.jpg"
import img9 from "@/assets/images/loaves.jpg"

export default function Home() {
  const navigate = useNavigate();

   const [active, setActive] = useState(0); // middle card is active initially

 


const [hovered, setHovered] = useState(null)

const cards = [
  {
    title: "Morning Latte Art",
    desc: "Where every swirl tells a story of passion and perfection.",
    img: img1,
  },
  {
    title: "The Perfect Pour",
    desc: "Master the delicate balance between espresso and milk.",
    img: img2,
  },
  {
    title: "Freshly Baked Bagels",
    desc: "Soft, golden, and ready to pair with your favorite brew.",
    img: img3,
  },
  {
    title: "Golden Bread Loaves",
    desc: "Hand-kneaded and oven-baked to crisp perfection.",
    img: img4,
  },
  {
    title: "Avocado Toast Delight",
    desc: "Creamy, crunchy, and full of morning energy.",
    img: img5,
  },
  {
    title: "Flaky Croissants",
    desc: "Layers of buttery bliss fresh from our bakery.",
    img: img6,
  },
  {
    title: "Espresso Shot",
    desc: "Strong, bold, and brewed for the true coffee lover.",
    img: img7,
  },
  {
    title: "Rich Mocha Blend",
    desc: "A sweet fusion of chocolate and caffeine perfection.",
    img: img8,
  },
  {
    title: "The Artisan Loaves",
    desc: "Crafted with time, love, and the warmth of our ovens.",
    img: img9,
  },
];




  const menu = [
    { name: "Caffe Macchiato", price: 15, desc: "Shot of espresso extracted the Italian way." },
    { name: "Caffe Latte", price: 20, desc: "Espresso mixed with steamed milk foamed." },
    { name: "Espresso Macchiato", price: 25, desc: "Espresso marked with foamed milk." },
    { name: "Caffe Americano", price: 18, desc: "Espresso topped with hot water." },
    { name: "Hot Chocolate", price: 25, desc: "Hot chocolate blended with steamed milk." },
    { name: "Strawberry Milk", price: 22, desc: "Strawberry blended with steamed milk." },
    { name: "Asian Lemon Tea", price: 25, desc: "Ask your barista about our selection of teas." },
    { name: "Black Asian Tea", price: 25, desc: "A blend of black tea, spices, honey and milk." },
  ]

  return (
    <div className="text-center text-amber-900">
      {/* 🔸 HERO SECTION */}

<section
  className="relative bg-cover bg-center bg-fixed h-screen flex flex-col items-center justify-center"
  style={{ backgroundImage: `url(${coffeeBeans})` }}
>
  {/* dark overlay */}
  <div className="bg-black/60 absolute inset-0" />

  {/* text content */}
  <div className="relative z-10 flex flex-col items-center text-center space-y-6">
    <h1 className="text-white text-6xl font-bold tracking-wide drop-shadow-lg pb-20">
      Welcome to <br /> The Brew n Crumbs
    </h1>

    {/* ✨ Animated Join Us Button */}
{/* ✨ Animated Join Us Button */}
<motion.button
  onClick={() => navigate("/community/feed")}
  initial={{ y: 60, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{
    duration: 1.2,
    ease: [0.25, 0.1, 0.25, 1], // smooth cubic easing
  }}
  whileHover={{
    scale: 1.12,
    backgroundColor: "rgba(42, 25, 7, 0.9)", // darker brown
    boxShadow: "0px 0px 30px rgba(42, 25, 7, 0.6)", // subtle brown glow
    transition: { duration: 0.4, ease: "easeOut" },
  }}
  className="mt-20 px-20 py-5 bg-[rgba(62,39,16,0.85)] text-white text-[28px] text-lg font-semibold rounded-full shadow-md transition-all duration-300"
>
  Join Us 
</motion.button>

  </div>
  
</section>


       <section className="py-20 text-center bg-[#fff7f0]">
      <h2 className="text-4xl font-semibold mb-4">The Elegance a Bite Beholds</h2>
      <p className="text-gray-600 mb-10">Discover flavors through a new lens</p>

      <div className="relative flex justify-center items-center h-[420px]">
        {cards.map((card, index) => {
          const offset = index - active;
          const absOffset = Math.abs(offset);

          const scale = 1 - absOffset * 0.1;
          const translateX = offset * 220;
          const translateY = absOffset * 20;
          const zIndex = 100 - absOffset * 10;
          const opacity = 1 - absOffset * 0.2;

          return (
            <div
              key={index}
              onMouseEnter={() => setActive(index)}
              className="absolute w-64 h-96 rounded-2xl overflow-hidden transition-all duration-500 ease-out shadow-lg cursor-pointer"
              style={{
                transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`,
                zIndex,
                opacity,
              }}
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4 text-left text-white">
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="text-sm">{card.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

<button
  onClick={() => navigate("/menu")}
  className="mt-10 border border-gray-400 text-gray-700 px-5 py-2 text-[28px] rounded-full hover:bg-gray-100 transform transition-transform duration-300 hover:scale-110"
>
  Explore More 
</button>

    </section>

   <section className="bg-[#fff7f0] py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Text Section */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-5x8 md:text-6xl font-semibold text-[#1c1a17] mb-4">
            Get New Updates And Discount Offers.
          </h2>
          <p className="text-gray-900 md:text-2xl mb-10">
            Score deals and stay ahead! Get notified of new arrivals, discounts, and offers by signing up for updates.
          </p>

          <div className="flex items-center justify-center md:justify-start bg-[#f4ece3] rounded-full overflow-hidden w-full md:w-[540px] shadow-md">
            <input
              type="email"
              placeholder="Your Email..."
              className="flex-1 px-5 py-3 bg-transparent text-sm text-gray-700 focus:outline-none"
            />
            <button className="bg-[#5c3b21] text-white text-sm px-9 py-3 font-medium hover:bg-[#7a4f2a] transition-colors">
              SUBSCRIBE
            </button>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="relative flex-1 flex justify-center md:justify-end">
          <img
            src={coffeeBag}
            alt="Coffee Bag"
            className="w-118 md:w-80 z-80"
          />
        
          {/* Optional floating coffee beans for decoration */}
          <div className="absolute inset-0 flex flex-wrap justify-center gap-3 opacity-20">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="w-10 h-10 bg-[url('/path-to-bean.png')] bg-contain bg-no-repeat"
              />
            ))}
          </div>
        </div>
      </div>
    </section>

     

      {/* 🔸 QUOTE SECTION */}
      <section
        className="relative bg-cover bg-center py-32 text-white"
        style={{ backgroundImage: `url(${coffeeBeans})` }}
      >
        <div className="bg-black/70 absolute inset-0" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-semibold leading-snug mb-4">
            “ GOOD IDEAS START WITH BRAINSTORMING <br /> GREAT IDEAS START WITH COFFEE ”
          </h3>
          <p className="text-lg font-medium">— JOE HAMILTON —</p>
        </div>
      </section>
    </div>
  )
}
