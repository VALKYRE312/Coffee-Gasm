import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Blog() {
  const navigate = useNavigate();

  // === Carousel Data ===
  const cards = [
    {
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      title: "Savor the Moments",
      desc: "Every flavor tells a story of its own.",
    },
    {
      img: "https://images.unsplash.com/photo-1498579809087-ef1e558fd1da",
      title: "Art of Plating",
      desc: "When food becomes a visual delight.",
    },
    {
      img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
      title: "Brewed Perfection",
      desc: "Every sip crafted to perfection.",
    },
    {
      img: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543",
      title: "The Golden Crust",
      desc: "A crisp outside, a warm heart inside.",
    },
    {
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      title: "Nature’s Palette",
      desc: "Colors of freshness served daily.",
    },
  ];

  // Duplicate for seamless scroll illusion
  const extendedCards = [...cards, ...cards];

  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);

  // === Linear Auto Slide ===
  useEffect(() => {
    const interval = setInterval(() => {
      if (!paused) {
        setOffset((prev) => (prev + 1) % (cards.length * 300)); // smooth slide
      }
    }, 20);
    return () => clearInterval(interval);
  }, [paused]);

  // === Reviews Data ===
  const reviews = [
    {
      name: "Ava Williams",
      text: "Every post feels like a story — Brew & Crumb never disappoints!",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      name: "Daniel Smith",
      text: "Loved reading about their coffee origins. So inspiring!",
      img: "https://randomuser.me/api/portraits/men/64.jpg",
    },
    {
      name: "Sophia Johnson",
      text: "A blog that makes you taste every word. Beautifully written.",
      img: "https://randomuser.me/api/portraits/women/47.jpg",
    },
  ];

  return (
    <div className="bg-[#fff7f0] text-gray-800">

      {/* ================== HERO SECTION ================== */}
      <section
        className="relative h-[70vh] flex flex-col justify-center items-center text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Brew & Crumb Stories
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-xl mx-auto">
            From bean to bite — every creation has a tale worth sharing.
          </p>
        </motion.div>
      </section>

      {/* ================== OUR STORIES (LINEAR DEPTH CAROUSEL) ================== */}
      <section className="py-20 text-center bg-[#fff7f0] overflow-hidden">
        <h2 className="text-4xl font-semibold mb-4">Our Stories</h2>
        <p className="text-gray-600 mb-10">A journey through taste and tales</p>

        <div
          className="relative flex justify-center items-center overflow-hidden w-full"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex gap-8"
            style={{
              transform: `translateX(-${offset}px)`,
              transition: "transform 0.05s linear",
              width: `${extendedCards.length * 300}px`,
            }}
          >
            {extendedCards.map((card, i) => {
              // compute depth simulation
              const middle = 2; // center index visual reference
              const position = (i - offset / 300 + cards.length) % cards.length;
              const depth = Math.abs(position - middle);
              const scale = 1 - depth * 0.1;
              const opacity = 1 - depth * 0.2;
              const blur = depth * 2;

              return (
                <motion.div
                  key={i}
                  className="relative rounded-2xl overflow-hidden shadow-lg"
                  style={{
                    width: "250px",
                    height: "320px",
                    flexShrink: 0,
                    transform: `scale(${scale})`,
                    opacity,
                    filter: `blur(${blur}px)`,
                    transition: "transform 0.3s, opacity 0.3s, filter 0.3s",
                  }}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4 text-left text-white">
                    <h3 className="text-lg font-semibold">{card.title}</h3>
                    <p className="text-sm">{card.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => navigate("/guide")}
          className="mt-10 border border-gray-400 text-gray-700 px-6 py-2 text-[22px] rounded-full hover:bg-gray-100 transform transition-transform duration-300 hover:scale-110"
        >
          Read Our Guide
        </button>
      </section>

      {/* ================== HIGHLIGHTS SECTION ================== */}
      <section className="py-16 bg-[#fefaf6] text-center">
        <h2 className="text-3xl font-semibold mb-10">Highlights</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Perfect Roast",
              desc: "Discover how each roast unlocks new flavors.",
              img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03",
            },
            {
              title: "Seasonal Menu",
              desc: "Fresh, seasonal ingredients inspire our creations.",
              img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
            },
            {
              title: "Community Love",
              desc: "Sharing the warmth of coffee with our people.",
              img: "https://images.unsplash.com/photo-1498804103079-a6351b050096",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-md bg-white"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================== CLIENT REVIEWS ================== */}
      <section className="py-20 bg-[#fff7f0] text-center">
        <h2 className="text-3xl font-semibold mb-10">Client Reviews</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <img
                src={rev.img}
                alt={rev.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <p className="text-gray-600 italic mb-3">“{rev.text}”</p>
              <h4 className="font-semibold text-lg">{rev.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================== FOOTER ================== */}
      <footer className="bg-[#222] text-gray-300 py-10 text-center">
        <p className="text-lg font-medium">Brew & Crumb © 2025</p>
        <p className="text-sm text-gray-400 mt-2">
          Crafted with love — where every story begins with a sip.
        </p>
      </footer>
    </div>
  );
}