import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { Heart, MoreVertical } from "lucide-react"; // For like button

export default function ProfilePage() {
  const { users, setUsers, currentUser, setCurrentUser } = useUser();
  const [selectedPost, setSelectedPost] = useState(null); // which post is open
const [commentText, setCommentText] = useState(""); // current comment input
const [showMenu, setShowMenu] = useState(false); // dropdown toggle
const [newPostDescription, setNewPostDescription] = useState("");
const [selectedMenu, setSelectedMenu] = useState(null);


  const navigate = useNavigate();
  const { username } = useParams();

  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

useEffect(() => {
  if (users && currentUser) {
    const profile = users.find(u => u.username === username) || currentUser;

    if (profile) {
      // ✅ Make sure all the fields exist (prevents crash)
      const safeProfile = {
        name: "",
        username: "",
        bio: "",
        location: "",
        profilePic: "",
        posts: [],
        followers: [],
        following: [],
        ...profile, // merge existing data (if any)
      };
      setUserProfile(safeProfile);
    } else {
      setUserProfile(null);
    }
    setLoading(false);
  }
}, [users, currentUser, username]);


  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-[#6b3e15]">Loading profile...</div>;
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fff8f0] text-center p-8">
        <h2 className="text-3xl font-bold text-[#6b3e15] mb-4">No Profile Found</h2>
        <p className="text-[#8a6a4a] mb-6">This profile does not exist.</p>
        <button
          onClick={() => navigate("/community")}
          className="bg-[#6b3e15] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#a66a2a] transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  const isOwnProfile = currentUser.username === userProfile.username;
const isFollowing = Array.isArray(userProfile.followers) && currentUser
  ? userProfile.followers.includes(currentUser.username)
  : false;



  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/"); // go home or login page
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account? This cannot be undone.")) {
      const updatedUsers = users.filter(u => u.username !== currentUser.username);
      setUsers(updatedUsers);
      setCurrentUser(null);
      localStorage.removeItem("currentUser");
      navigate("/");
    }
  };


  const handleFollowToggle = () => {
    const updatedUsers = users.map(u => {
      if (u.username === userProfile.username) {
        return {
          ...u,
          followers: isFollowing
            ? u.followers.filter(id => id !== currentUser.username)
            : [...u.followers, currentUser.username],
        };
      }
      if (u.username === currentUser.username) {
        return {
          ...u,
          following: isFollowing
            ? u.following.filter(id => id !== userProfile.username)
            : [...u.following, userProfile.username],
        };
      }
      return u;
    });

    setUsers(updatedUsers);
    setCurrentUser(updatedUsers.find(u => u.username === currentUser.username));
  };

  

// Add this inside ProfilePage, above return:
// ✅ Add this inside your component (replace old handleAddPost)
const handleAddPost = (file) => {
  if (!file) return;

  const reader = new FileReader();
  reader.onloadend = () => {
    const img = new Image();
    img.src = reader.result;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const MAX_WIDTH = 800;
      const scale = MAX_WIDTH / img.width;
      const width = MAX_WIDTH;
      const height = img.height * scale;

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.7);

      const newPost = {
        id: Date.now(),
        image: compressedDataUrl,
        likes: [],
        comments: [],
        description: newPostDescription.trim() || "", // ✅ add description
        createdAt: new Date().toISOString(), // ✅ add timestamp
      };

      const updatedUsers = users.map((u) => {
        if (u.username === currentUser.username) {
          return { ...u, posts: [...u.posts, newPost] };
        }
        return u;
      });

      setUsers(updatedUsers);
      setCurrentUser(updatedUsers.find((u) => u.username === currentUser.username));

      // ✅ clear description after posting
      setNewPostDescription("");
    };
  };

  reader.readAsDataURL(file);
};



const openPost = (post) => setSelectedPost(post);
const closePost = () => {
  setSelectedPost(null);
  setCommentText("");
};

const handleLike = (postId) => {
  const updatedUsers = users.map((u) => {
    const updatedPosts = u.posts.map((p) => {
      if (p.id === postId) {
        const hasLiked = p.likes.includes(currentUser.username);
        return {
          ...p,
          likes: hasLiked
            ? p.likes.filter((name) => name !== currentUser.username)
            : [...p.likes, currentUser.username],
        };
      }
      return p;
    });
    return { ...u, posts: updatedPosts };
  });

  setUsers(updatedUsers);
  setCurrentUser(updatedUsers.find((u) => u.username === currentUser.username));
};


const handleComment = (postId) => {
  if (!commentText.trim()) return;

  const updatedUsers = users.map((u) => {
    const updatedPosts = u.posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, { username: currentUser.username, text: commentText }],
        };
      }
      return p;
    });
    return { ...u, posts: updatedPosts };
  });

  setUsers(updatedUsers);
  setCurrentUser(updatedUsers.find((u) => u.username === currentUser.username));
  setCommentText("");
};


const handleDeletePost = (postId) => {
  if (!window.confirm("Delete this post?")) return;

  const updatedUsers = users.map((u) => {
    if (u.username === currentUser.username) {
      return {
        ...u,
        posts: u.posts.filter((p) => p.id !== postId),
      };
    }
    return u;
  });

  setUsers(updatedUsers);
  setCurrentUser(updatedUsers.find((u) => u.username === currentUser.username));
};

const handleEditPost = (postId) => {
  const postToEdit = currentUser.posts.find((p) => p.id === postId);
  if (!postToEdit) return;

  const newDesc = prompt("Edit your post description:", postToEdit.description || "");
  if (newDesc === null) return;

  const updatedUsers = users.map((u) => {
    if (u.username === currentUser.username) {
      return {
        ...u,
        posts: u.posts.map((p) =>
          p.id === postId ? { ...p, description: newDesc } : p
        ),
      };
    }
    return u;
  });

  setUsers(updatedUsers);
  setCurrentUser(updatedUsers.find((u) => u.username === currentUser.username));
};




  return (
    <div className="min-h-screen bg-[#fff8f0] pt-[100px] flex flex-col items-center px-6">
      {isOwnProfile && (
        <div className="absolute top-6 right-6">
          <button onClick={() => setShowMenu(!showMenu)} className="p-2 hover:bg-[#f0e6dd] rounded-full">
            <MoreVertical size={24} className="text-[#6b3e15]" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg w-40 text-left z-50">
              <button
                onClick={handleLogout}
                className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Log Out
              </button>
              <button
                onClick={handleDeleteAccount}
                className="block w-full px-4 py-2 text-sm text-red-600 hover:bg-red-100"
              >
                Delete Account
              </button>
            </div>
          )}
        </div>
      )}
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white w-full max-w-3xl rounded-3xl shadow-lg p-8 text-center"
      >
        <img
          src={userProfile.profilePic || "https://via.placeholder.com/150"}
          alt="Profile"
          className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-[#6b3e15]/70"
        />
        <h2 className="text-3xl font-bold text-[#6b3e15] mt-4">{userProfile.name}</h2>
        <p className="text-[#8a6a4a]">@{userProfile.username}</p>
        <p className="text-[#6b3e15] mt-3">{userProfile.bio}</p>
        <p className="text-[#8a6a4a] text-sm mt-2">{userProfile.location}</p>

<div className="flex justify-center gap-6 mt-4">
  <div>
    <p className="font-bold text-[#6b3e15] text-lg">{userProfile.posts?.length || 0}</p>
    <p className="text-[#8a6a4a] text-sm">Posts</p>
  </div>
  <div>
    <p className="font-bold text-[#6b3e15] text-lg">{userProfile.followers?.length || 0}</p>
    <p className="text-[#8a6a4a] text-sm">Followers</p>
  </div>
  <div>
    <p className="font-bold text-[#6b3e15] text-lg">{userProfile.following?.length || 0}</p>
    <p className="text-[#8a6a4a] text-sm">Following</p>
  </div>
</div>


        {!isOwnProfile && (
          <button
            onClick={handleFollowToggle}
            className={`mt-4 px-6 py-2 rounded-full font-semibold ${
              isFollowing ? "bg-gray-300 text-gray-700" : "bg-[#6b3e15] text-white"
            }`}
          >
            {isFollowing ? "Unfollow" : "Follow"}
          </button>
        )}

{isOwnProfile && (
  <div className="mt-6 flex flex-col items-center gap-3">
    <textarea
      placeholder="Write something about your post..."
      value={newPostDescription}
      onChange={(e) => setNewPostDescription(e.target.value)}
      className="w-full max-w-md border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#6b3e15]/40"
    />

    <input
      type="file"
      accept="image/*"
      id="addPostInput"
      className="hidden"
      onChange={(e) => handleAddPost(e.target.files[0])}
    />
    <label
      htmlFor="addPostInput"
      className="cursor-pointer bg-[#6b3e15] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-[#a66a2a] transition text-lg"
    >
      Add Post
    </label>
  </div>
)}


  <h3 className="text-2xl font-semibold text-[#6b3e15] mt-10 mb-4">Posts</h3>
{Array.isArray(userProfile.posts) && userProfile.posts.length > 0 ? (
<div className="grid grid-cols-3 gap-4">
  {userProfile.posts.map((post, index) => (
    <div
      key={post.id || index}
      className="relative group rounded-xl overflow-hidden cursor-pointer"
      onClick={() => openPost(post)}
    >
      <img
        src={post.image || "/latte2.jpg"}
        alt="Post"
        className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Hover Menu */}
      {isOwnProfile && (
        <>
          {/* Three-dot icon appears on hover */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <MoreVertical
              size={22}
              className="text-white drop-shadow cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMenu(selectedMenu === post.id ? null : post.id);
              }}
            />
          </div>

          {/* Dropdown */}
          {selectedMenu === post.id && (
            <div
              className="absolute top-8 right-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => handleEditPost(post.id)}
                className="block w-full text-left px-4 py-2 text-sm text-[#3c2f2f] hover:bg-[#f5eee6]"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeletePost(post.id)}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          )}
        </>
      )}
    </div>
  ))}
</div>

) : (
  <p className="text-[#8a6a4a]">No posts yet.</p>
)}

{selectedPost && (
  <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-auto backdrop-blur-sm transition-opacity duration-300">
    <div className="bg-white rounded-2xl w-full max-w-5xl flex flex-col md:flex-row overflow-hidden shadow-2xl">

      {/* Big image */}
      <img
        src={selectedPost.image || "/latte2.jpg"}
        alt="Big post"
        className="w-full md:w-2/3 object-contain max-h-[90vh] bg-black"
      />

      {/* Comments + like */}
      <div className="w-full md:w-1/3 p-4 flex flex-col backdrop-blur-md bg-white/40">
        <div className="flex-1 overflow-y-auto">
          {!Array.isArray(selectedPost.comments) || selectedPost.comments.length === 0 ? (
            <p className="text-gray-500 text-sm">No comments yet.</p>
          ) : (
            selectedPost.comments.map((c, idx) => (
              <p key={idx} className="mb-2">
                <span
                  className="font-bold cursor-pointer text-[#6b3e15]"
                  onClick={() => navigate(`/profile/${c.username}`)}
                >
                  {c.username}
                </span>
                : {c.text}
              </p>
            ))
          )}
        </div>

        {/* Like + comment input */}
        <div className="mt-2 flex items-center gap-2">
          <button onClick={() => handleLike(selectedPost.id)}>
            <Heart
              size={24}
              className={`cursor-pointer ${
                selectedPost.likes?.includes(currentUser.username)
                  ? "text-red-500"
                  : "text-gray-400"
              }`}
            />
          </button>
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 border rounded-full px-4 py-2 outline-none bg-white/70 backdrop-blur-sm"
            onKeyDown={(e) => e.key === "Enter" && handleComment(selectedPost.id)}
          />
        </div>

        {/* Edit / Delete buttons — only visible to the post owner */}
{currentUser.username === userProfile.username && (
  <div className="flex justify-end gap-3 mt-3">
    <button
      onClick={() => handleEditPost(selectedPost.id)}
      className="text-sm text-[#6b3e15] font-semibold hover:text-[#a66a2a]"
    >
      Edit
    </button>
    <button
      onClick={() => handleDeletePost(selectedPost.id)}
      className="text-sm text-red-600 font-semibold hover:text-red-800"
    >
      Delete
    </button>
  </div>
)}


        <button
          className="mt-2 text-sm text-gray-500 hover:text-gray-700 self-end"
          onClick={closePost}
        >
          ✕
        </button>
      </div>
    </div>
  </div>
)}


      </motion.div>
    </div>
  );
}