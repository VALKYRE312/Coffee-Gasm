import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "@/assets/images/logo.png";
import { User, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LoginPopup from "../components/LoginPopup"; // ✅ import popup
import { useUser } from "../context/UserContext"; // ← import context


export default function Navbar() {
   const { currentUser } = useUser(); // get logged-in user
  const [expanded, setExpanded] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
 const navigate = useNavigate(); // ← add this

  const handleLogin = (data) => {
    console.log("User logged in:", data);
    setShowLogin(false);
   navigate(`/profile/${data.username}`); // navigate to user's profile after login
  };


  const linksLeft = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Menu", to: "/menu" },
    { name: "Gallery", to: "/gallery" },
  ];

  const linksRight = [
    { name: "Blog", to: "/blog" },
    { name: "Shop", to: "/shop" },
    { name: "Contact", to: "/contact" },
  ];

return (
  <>
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div
        className={`flex items-center justify-between gap-6 transition-all duration-700 ease-in-out bg-[#1c1a17]/90 rounded-full shadow-lg border border-[#3b352f] backdrop-blur-md
          ${expanded ? "px-10 py-3 w-[800px]" : "w-[80px] py-3 px-2 justify-center"}
        `}
      >
        {/* LEFT LINKS */}
        {expanded && (
          <ul className="flex items-center gap-6 text-sm text-white font-medium transition-opacity duration-500">
            {linksLeft.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `transition-colors duration-200 ${
                      isActive ? "text-amber-400" : "hover:text-amber-400"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}

        {/* LOGO */}
        <div
          onClick={() => setExpanded(!expanded)}
          className="relative flex items-center justify-center cursor-pointer rounded-full border-2 border-amber-400 bg-white/90 p-1 transition-transform duration-500 hover:scale-110"
        >
          <span className="absolute -inset-2 rounded-full bg-amber-400/70 blur-2xl animate-strong-glow opacity-90"></span>
          <img
            src={logo}
            alt="Coffee Gasm Logo"
            className="relative w-12 h-12 rounded-full object-cover animate-logo-pulse"
          />
        </div>

        {/* RIGHT LINKS */}
        {expanded && (
          <ul className="flex items-center gap-6 text-sm text-white font-medium transition-opacity duration-500">
            {linksRight.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `transition-colors duration-200 ${
                      isActive ? "text-amber-400" : "hover:text-amber-400"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}

            {/* Shopping Bag */}
            <li>
              <button
                onClick={() => navigate("/cart")}
                className="text-white hover:text-amber-400 transition-transform hover:scale-110"
              >
                <ShoppingBag size={18} />
              </button>
            </li>

            {/* 👤 Profile Icon */}
            <li>
          <button
          onClick={() => {
  console.log("👤 Profile icon clicked!");
  if (currentUser) {
    navigate(`/profile/${currentUser.username}`);
  } else {
    setShowLogin(true);
    console.log("Popup should now be visible");
  }
}}

            className="text-white hover:text-amber-400 transition-transform hover:scale-110"
          >
            <User size={20} />
          </button>
            </li>
          </ul>
        )}
      </div>
    </nav>

    {/* ✅ Login Popup Component */}
    <LoginPopup
        isOpen={showLogin} // force open for debugging
        onClose={() => setShowLogin(false)}
        onLogin={handleLogin}
    />
  </>
);

}
