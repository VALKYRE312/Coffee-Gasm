import React, { useState } from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function CommunityJoin() {
  const navigate = useNavigate();
    const { setUsers, setCurrentUser } = useUser(); // 👈 get context
  const [showPassword, setShowPassword] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    bio: "",
    location: "",
    password: "",
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setProfileImage(URL.createObjectURL(file));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


const handleSubmit = (e) => {
  e.preventDefault();

  // Create a new profile object including the profile image
  const newProfile = {
    ...formData,
    profilePic: profileImage, // save the uploaded profile image URL
    posts: [], // optional: start with an empty posts array
  };

  // Add this user to the list of users
  setUsers((prev) => [...prev, newProfile]);

  // Set this as the current user
  setCurrentUser(newProfile);


  // Notify the user
  alert("Profile created successfully!");

  // ✅ Navigate to the profile page WITH username
  navigate(`/profile/${formData.username}`);
};

console.log("Form values:", formData, "Image:", profileImage);


  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center px-6 pt-[120px] py-12"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/736x/ad/ae/a5/adaea59a933ed7c8a51f60670c7c2bb8.jpg')",
      }}
    >
      {/* Overlay for soft fade effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-[#1a0e05]/95 backdrop-blur-sm"></div>

      {/* Glassmorphic Card */}
      <div className="relative z-10 w-full max-w-lg">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl p-10 text-center text-[#3b2a1a]"
      >
        <h1 className="text-3xl font-bold text-white drop-shadow mb-2">
          Create Your Profile
        </h1>
        <p className="text-[#f2e8df] mb-8 text-sm">
          Join the Brew & Crumbs community and share your brewing & baking story.
        </p>

        {/* Profile Image Upload */}
        <div className="relative inline-block mb-6">
          <label htmlFor="profileUpload" className="cursor-pointer">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile Preview"
                className="w-32 h-32 rounded-full object-cover border-4 border-white/70 shadow-lg"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-md flex flex-col items-center justify-center text-white border-4 border-dashed border-white/60">
                <Camera size={28} className="mb-1" />
                <span className="text-sm">Upload</span>
              </div>
            )}
          </label>
          <input
            id="profileUpload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          {/* Name */}
          <div>
            <label className="block text-white font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-white font-medium mb-1">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-white font-medium mb-1">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              className="w-full px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 -top-1 text-white/90 text-sm"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-white font-medium mb-1">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="3"
              placeholder="Tell us about your coffee or baking journey..."
              className="w-full px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-white font-medium mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Mumbai, India"
              className="w-full px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </div>

<motion.button
  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.3)" }}
  transition={{ duration: 0.3 }}
  type="submit"
  disabled={!formData.name || !formData.username || !formData.password || !profileImage}
  className={`w-full py-3 rounded-full font-semibold text-lg mt-4 shadow-lg backdrop-blur-md border border-white/30
    ${!formData.name || !formData.username || !formData.password || !profileImage
      ? "bg-gray-500 cursor-not-allowed"
      : "bg-[#6b3e15]/70 text-white"
    }`}
>
  Join Now
</motion.button>

        </form>
      </motion.div>
      </div>
    </div>
  );
}