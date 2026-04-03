import React, { useEffect, useState } from "react";

import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext"; // import your global context


export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { addToCart, cart, wishlist, addToWishlist, removeFromWishlist } = useCart();

  const toggleWishlist = (item) => {
    if (wishlist.find((w) => w.id === item.id)) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  };

  const products = [
      // 🧁 Baking Ingredients
  {
    id: 1,
    name: "All-Purpose Flour",
    category: "ingredients",
    image: "https://static.toiimg.com/photo/76493322.cms",
    price: "180",
  },
  {
    id: 2,
    name: "Almond Flour",
    category: "ingredients",
    image: "https://hips.hearstapps.com/hmg-prod/images/almond-flour-in-bowl-and-almonds-on-wooden-table-royalty-free-image-1580088336.jpg",
    price: "350",
  },
  {
    id: 3,
    name: "Organic Cane Sugar",
    category: "ingredients",
    image: "https://desify.in/cdn/shop/files/IMG-3760.webp?v=1751344730",
    price: "220",
  },
  {
    id: 4,
    name: "Cocoa Powder",
    category: "ingredients",
    image: "https://chocolatiering.com/wp-content/uploads/2022/09/how-to-make-cocoa-powder-from-cacao-beans.jpg",
    price: "275",
  },
  {
    id: 5,
    name: "Instant Yeast",
    category: "ingredients",
    image: "https://hicaps.com.ph/wp-content/uploads/2023/03/instant-dry-yeast.jpg",
    price: "150",
  },
  {
    id: 6,
    name: "Vanilla Extract",
    category: "ingredients",
    image: "https://www.12taste.com/in/wp-content/uploads/2022/06/extract-vanilla-vanilla-stick-with-vanilla-sugar-wooden-backgrounds-955x1024.jpg",
    price: "320",
  },
  {
    id: 7,
    name: "Chocolate Chips",
    category: "ingredients",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGbdceKH2EP5W-32cPrQqO-jQj7OJlYrbqINMojoCxCGCvLU_2pxzyeFbUe9BevLVrGLo&usqp=CAU",
    price: "250",
  },
  {
    id: 8,
    name: "Baking Powder",
    category: "ingredients",
    image: "https://www.thespruceeats.com/thmb/6eE_RoDmqGc2Q68SgSTYvEcertY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/flour-powder-wheat-jar-large-581a913f3df78cc2e8953270.jpg",
    price: "120",
  },
  {
    id: 9,
    name: "Himalayan Pink Salt",
    category: "ingredients",
    image: "https://dailyfarmer.in/cdn/shop/articles/SEOon_Himalayan-PInk-Salt.webp?v=1747807466&width=535",
    price: "180",
  },
  {
    id: 10,
    name: "Rolled Oats",
    category: "ingredients",
    image: "https://cdn1.healthians.com/blog/wp-content/uploads/2025/04/Oats-Image.jpg",
    price: "200",
  },

  // 🍳 Appliances & Tools
  {
    id: 11,
    name: "Stand Mixer",
    category: "appliances",
    image: "https://www.livingandhome.co.uk/cdn/shop/files/AI1343-1000-2.jpg?v=1716891556",
    price: "4,999",
  },
  {
    id: 12,
    name: "Electric Hand Whisk",
    category: "appliances",
    image: "https://images.meesho.com/images/products/479238841/cbbsi_512.webp?width=512",
    price: "1,299",
  },
  {
    id: 13,
    name: "Digital Kitchen Scale",
    category: "appliances",
    image: "https://m.media-amazon.com/images/I/61Vt5Egqf4L._AC_UF1000,1000_QL80_.jpg",
    price: "899",
  },
  {
    id: 14,
    name: "Non-stick Baking Tray",
    category: "appliances",
    image: "https://m.media-amazon.com/images/I/61ATwliEyFL.jpg",
    price: "650",
  },
  {
    id: 15,
    name: "Silicone Spatula Set",
    category: "appliances",
    image: "https://royalkart.in/cdn/shop/files/12-pcs-spatula-spoon-natural-wooden-handles-cooking-toolsroyalkart-the-urban-store-743376.jpg?v=1726503836",
    price: "499",
  },
  {
    id: 16,
    name: "Measuring Cup Set",
    category: "appliances",
    image: "https://i.ebayimg.com/images/g/tEUAAOSwSiBmTuF4/s-l1200.jpg?im=Resize=(420,420)",
    price: "299",
  },
  {
    id: 17,
    name: "Muffin Tray",
    category: "appliances",
    image: "https://www.lecreuset.co.uk/on/demandware.static/-/Sites-master-catalog-LC/default/dwc34bd184/images/lifestyleImages/Bakeware/MB460044_Bakeware_40.jpg",
    price: "550",
  },
  {
    id: 18,
    name: "Rolling Pin",
    category: "appliances",
    image: "https://media-production.procook.io/13abac9537ba2cc221ea591814090f3c.jpg",
    price: "399",
  },
  {
    id: 19,
    name: "Bread Maker Machine",
    category: "appliances",
    image: "https://www.kitchenware.com.au/_next/image?url=https%3A%2F%2Fmedia.kitchenware.com.au%2Fkitchenwarehouse%2Fimage%2Fupload%2Fc_fill%2Cg_face%2Cw_1250%2Ff_auto%2Ft_PDP_2000x2000%2FSupplier%2520Images%2520%2F2000px%2FSunbeam-ExpressBake-BMM4000SS-Bread-Maker-Stainless-Steel_9_2000px.jpg%3Fimagetype%3Dpdp_full&w=828&q=75",
    price: "6,499",
  },
  {
    id: 20,
    name: "Cooling Rack",
    category: "appliances",
    image: "https://m.media-amazon.com/images/I/815c18lgRSL.jpg",
    price: "450",
  },

  // ☕ Coffee Beans & Essentials
  {
    id: 21,
    name: "Arabica Beans",
    category: "coffee",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDjbddO_qR4XBTsG_xNJkFOx4MIiMAp7Yhcb5Cm9VOdEvp0hXBTk6_7F_xr2s0LmV8ElU&usqp=CAU",
    price: "480",
  },
  {
    id: 22,
    name: "Robusta Beans",
    category: "coffee",
    image: "https://2.wlimg.com/product_images/bc-full/2024/6/13467258/robusta-aaa-green-coffee-beans-1718425281-7478486.jpeg",
    price: "420",
  },
  {
    id: 23,
    name: "Espresso Roast",
    category: "coffee",
    image: "https://coffeebros.com/cdn/shop/articles/the-difference-between-espresso-roast-coffee-and-dark-roast-coffee.jpg?v=1667511867",
    price: "520",
  },
  {
    id: 24,
    name: "Cold Brew Blend",
    category: "coffee",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKgzA2HRL-_k-ycbWlfdiaAeXAemCL9zVI6eaCJ4zHLzqlPjp2oYDngW0Z90Ax1Uh14ww&usqp=CAU",
    price: "499",
  },
  {
    id: 25,
    name: "House Blend",
    category: "coffee",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN9Ci_QTsmzXgkbFqef_FA0F3-rOmlqVUYbQ&s",
    price: "450",
  },
  {
    id: 26,
    name: "Mocha Blend",
    category: "coffee",
    image: "https://www.dilettantemochacafe.com/cdn/shop/articles/Is_Mocha_Considered_Coffee_Blog_Post_1800_x_800_px_600x.png?v=1653332310",
    price: "530",
  },
  {
    id: 27,
    name: "French Roast",
    category: "coffee",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAQC8ZKll3Hl291ACGOJffo8WrpESFr7ehTH4fvVRNwM84Kf4C1hAaYrryPSp45VTA1Cw&usqp=CAU",
    price: "560",
  },
  {
    id: 28,
    name: "Ethiopian Yirgacheffe",
    category: "coffee",
    image: "https://about.starbucks.com/uploads/2025/01/Starbucks-Ethiopia-Single-Origin-Coffee-1-scaled.jpg",
    price: "620",
  },
  {
    id: 29,
    name: "Colombian Supremo",
    category: "coffee",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5jG3HMvD_FUcMX7T7UJoIS6MCSD-HtfZeKA&s",
    price: "80",
  },
  {
    id: 30,
    name: "Decaf Blend",
    category: "coffee",
    image: "https://cloudlandcoffee.com/cdn/shop/files/decaf-coffee-3372618.jpg?v=1757691040",
    price: "400",
  },
];




  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((item) => item.category === activeCategory);





  return (
    <div className="bg-[#f5ebe0] min-h-screen py-12 px-6 md:px-16">
      {/* Hero Section */}
      <div className="text-center mb-12" >
        <h1 className="text-4xl md:text-5xl font-bold text-[#3e2723] mb-3">
          Shop Your Crumb & Brew
        </h1>
        <p className="text-[#6d4c41] text-lg">
          Explore premium ingredients, appliances, and coffee essentials.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap" >
        {["all", "ingredients", "appliances", "coffee"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
              activeCategory === cat
                ? "bg-[#3e2723] text-white shadow-lg"
                : "bg-[#d7ccc8] text-[#3e2723] hover:bg-[#bcaaa4]"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-96 object-cover"
            />
            <div className="p-5 text-center">
              <h3 className="text-lg font-semibold text-[#3e2723]">
                {item.name}
              </h3>
              <p className="text-[#6d4c41] mt-1">₹{item.price}</p>

<div className="mt-4 flex justify-center items-center gap-4">
                <button
                  onClick={() => addToCart(item)}
                  className="bg-[#3e2723] text-white px-5 py-2 rounded-full hover:bg-[#5d4037] transition"
                >
                  Add to Cart
                </button>

  <button
    onClick={() => toggleWishlist(item)}
    className=" text-2xl hover:scale-110 transition-transform"
  >
     {wishlist?.find((w) => w.id === item.id) ? (
      <FaHeart className="text-red-500" />
    ) : (
      <FaRegHeart className="text-[#3e2723]" />
    )}
  </button>
</div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}