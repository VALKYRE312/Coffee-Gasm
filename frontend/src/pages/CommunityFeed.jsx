import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Search,
  Bell,
  Bookmark,
  Users,
  Home,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext"; // ✅ import user context

export default function CommunityFeed() {
  const navigate = useNavigate();
  const { users, currentUser } = useUser(); // ✅ access real user data
  const [selectedPost, setSelectedPost] = useState(null);
  const [likedPosts, setLikedPosts] = useState({});

  // ✅ Filter posts to show only current user’s posts
  const userPosts = currentUser?.posts || [];

  const toggleLike = (id) => {
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex min-h-screen bg-[#f5eee6] text-[#3c2f2f]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#ede0d4] p-6 shadow-lg flex flex-col justify-between h-screen sticky top-0">

        <div>
          <h1 className="text-2xl font-bold mb-8">☕</h1>
          <ul className="space-y-6 text-lg">
            <li className="flex items-center gap-3 cursor-pointer hover:text-[#5c3b21] transition">
              <Home size={20} /> Home
            </li>
            <li className="flex items-center gap-3 cursor-pointer hover:text-[#5c3b21] transition">
              <Search size={20} /> Explore
            </li>
            <li className="flex items-center gap-3 cursor-pointer hover:text-[#5c3b21] transition">
              <Bell size={20} /> Notifications
            </li>
            <li className="flex items-center gap-3 cursor-pointer hover:text-[#5c3b21] transition">
              <Users size={20} /> Manage Community
            </li>
            <li className="flex items-center gap-3 cursor-pointer hover:text-[#5c3b21] transition">
              <Bookmark size={20} /> Bookmarks
            </li>
          </ul>
        </div>
      </aside>

      {/* Main Feed */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-semibold">Community Feed</h2>
          <div className="flex items-center gap-6 text-[#5c3b21]">
            <Search className="cursor-pointer" />
            <MessageCircle className="cursor-pointer" />
            <img
              src={currentUser?.profilePic || "https://i.pravatar.cc/40"}
              alt="Profile"
              className="w-10 h-10 rounded-full cursor-pointer"
              onClick={() => navigate(`/profile/${currentUser?.username}`)}
            />
          </div>
        </div>

        {/* Stories (user’s own story for now) */}
        <div className="flex gap-6 mb-10">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#c4a484] to-[#8d6e63] flex items-center justify-center cursor-pointer shadow-md"
          >
            <img
              src={currentUser?.profilePic || "https://i.pravatar.cc/80"}
              alt="story"
              className="w-14 h-14 rounded-full border-2 border-white"
            />
          </motion.div>
        </div>

        {/* Feed Posts (only current user’s) */}
        {userPosts.length > 0 ? (
          <div className="space-y-8">
            {userPosts.map((post) => (
  <motion.div
    key={post.id}
    whileHover={{ scale: 1.01 }}
    transition={{ duration: 0.3 }}
    className="bg-[#fffaf5] rounded-2xl shadow-md p-4 flex flex-col md:flex-row gap-6 max-w-5xl mx-auto"
  >
    {/* LEFT: Post Image */}
    <div className="flex-1">
      <div className="flex items-center gap-3 mb-3">
        <img
          src={currentUser?.profilePic}
          alt={currentUser?.username}
          className="w-10 h-10 rounded-full cursor-pointer"
          onClick={() => navigate(`/profile/${currentUser?.username}`)}
        />
        <span
          className="font-semibold cursor-pointer hover:text-[#5c3b21]"
          onClick={() => navigate(`/profile/${currentUser?.username}`)}
        >
          @{currentUser?.username}
        </span>
      </div>

      <img
        src={post.image}
        alt="Post"
        className="rounded-xl w-full h-[400px] object-cover"
      />

      <div className="flex items-center gap-4 mt-3">
        <Heart
          className={`cursor-pointer ${
            likedPosts[post.id] ? "fill-[#5c3b21] text-[#5c3b21]" : ""
          }`}
          onClick={() => toggleLike(post.id)}
        />
        <MessageCircle
          className="cursor-pointer"
          onClick={() => setSelectedPost(post)}
        />
      </div>
    </div>

    {/* RIGHT: Description & Metadata */}
    <div className="w-full md:w-[300px] bg-[#fffaf5] border-l border-[#e4d3c3] pl-6 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-semibold text-[#3c2f2f] mb-2">Description</h3>
        <p className="text-[#5c3b21] text-base mb-4">
          {post.caption || "No description provided ☕"}
        </p>
      </div>

      <p className="text-sm text-gray-500 mt-auto">
        Posted on:{" "}
        {post.createdAt
          ? new Date(post.createdAt).toLocaleString()
          : "Unknown date"}
      </p>
    </div>
  </motion.div>
))}

          </div>
        ) : (
          <p className="text-gray-500 mt-10 text-center">
            You haven’t posted anything yet ☕
          </p>
        )}
      </main>

{/* Floating comment section beside post */}
{selectedPost && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 flex items-center justify-center"
    onClick={(e) => {
      if (e.target === e.currentTarget) setSelectedPost(null);
    }}
  >
    <div className="relative flex items-center gap-6">
      {/* Post Card (left side) */}
      <motion.div
        layoutId={`post-${selectedPost.id}`}
        className="bg-[#fffaf5] rounded-2xl shadow-2xl w-[600px] max-w-full overflow-hidden"
      >
        <img
          src={selectedPost.image}
          alt="Post"
          className="w-full h-[400px] object-cover"
        />
        <div className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={selectedPost.profilePic}
              alt={selectedPost.username}
              className="w-10 h-10 rounded-full"
            />
            <span className="font-semibold">@{selectedPost.username}</span>
          </div>
          <p className="text-lg">{selectedPost.caption}</p>
        </div>
      </motion.div>

      {/* Comment Panel (slides in from behind the post, same height) */}
      <motion.div
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="bg-[#fffaf5] rounded-2xl shadow-2xl w-[600px] max-w-full h-[400px] p-6 relative"
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedPost(null)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-lg font-bold"
        >
          ✖
        </button>

        <h3 className="text-xl font-semibold mb-4">Comments</h3>

{/* Comments List */}
<div className="max-h-[230px] overflow-y-auto space-y-3 mb-4 border-t pt-3">
  {selectedPost.comments && selectedPost.comments.length > 0 ? (
    selectedPost.comments.map((comment, index) => (
      <div key={index} className="border-b pb-2">
        <p className="font-medium">@{comment.username}</p>
        <p className="text-gray-600 text-sm">{comment.text}</p>
      </div>
    ))
  ) : (
    <p className="text-gray-500 text-sm italic">No comments yet ☕</p>
  )}
</div>


        {/* Comment Input */}
        <div className="flex items-center gap-2 absolute bottom-4 left-0 right-0 px-6">
          <input
            type="text"
            placeholder="Write a comment..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-brown-200"
          />
          <button className="bg-[#5c3b21] text-white px-4 py-2 rounded-lg hover:bg-[#3c2f2f]">
            Post
          </button>
        </div>
      </motion.div>
    </div>
  </motion.div>
)}
     
    </div>
  );
}
