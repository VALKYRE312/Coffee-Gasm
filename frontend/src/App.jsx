import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import MenuB from "./pages/MenuB";
import MenuC from "./pages/MenuC";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Blog from "./pages/Blog";

import Signup from "./pages/Signup";
import Contact from "./pages/Contact";
import AboutUs from "./pages/AboutUs"; // ✅ fixed
import Gallery from "./pages/Gallery";
import Shop from "./pages/Shop";
import CommunityJoin from "./pages/CommunityJoin";
import CommunityFeed from "./pages/CommunityFeed";
import ProfilePage from "./pages/ProfilePage";
import { CartProvider } from "./context/CartContext"; // ← import provider


function App() {

    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      easing: "ease-in-out",
      once: false, // whether animation should happen only once
      mirror: true, // animate elements when scrolling up
    });
  }, []);
  
  return (
    <CartProvider> {/* ← wrap your app here */}
      <div className="flex flex-col min-h-screen bg-cream">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/brew" element={<MenuB />} />
            <Route path="/crumb" element={<MenuC />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/blog" element={<Blog />} />
            
            <Route path="/signup" element={<Signup />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/community" element={<CommunityJoin />} />
            <Route path="/community/feed" element={<CommunityFeed />} />
            
           <Route path="/profile/:username" element={<ProfilePage />} />

          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}


export default App;