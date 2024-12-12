// import Navbar from "../components/Navbar";
// import CateogryCreatePost from "../components/CateogryCreatePost";
// import ForumPostList from "../components/ForumPostList";
// import Footer from "../components/Footer";
// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import GeneralHelpers from "../utils/general-helpers";
// import Loader from "../components/Loader";
// import axiosInstance from "../api/axios";
// import { useAuth } from "../hooks/useAuth";

// const ForumCategory = () => {
//   const { id } = useParams();
//   const [loading, setLoading] = useState(false);
//   const [categoryPosts, setCategoryPosts] = useState([]);
//   const [searchQuery, setSearchQuery] = useState(""); // Search query state
//   const { auth } = useAuth();

//   // Fetch posts when the component mounts
//   async function fetchCategoryPosts(postId) {
//     setLoading(true);
//     try {
//       const response = await axiosInstance.get(`/categories/${postId}/posts/`);
//       setCategoryPosts(response.data);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     fetchCategoryPosts(id);
//   }, [id]);

//   // Filter posts based on search query (matching post_title)
//   const filteredPosts = categoryPosts.filter((post) =>
//     post.post_title.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const timeAgoFormat = (dateString) => {
//     const now = new Date();
//     const pastDate = new Date(dateString);
//     const diffInMs = now - pastDate; // Difference in milliseconds

//     const seconds = Math.floor(diffInMs / 1000);
//     const minutes = Math.floor(seconds / 60);
//     const hours = Math.floor(minutes / 60);
//     const days = Math.floor(hours / 24);
//     const weeks = Math.floor(days / 7);
//     const months = Math.floor(days / 30);
//     const years = Math.floor(days / 365);

//     if (years > 0) return `${years} year${years > 1 ? "s" : ""} ago`;
//     if (months > 0) return `${months} month${months > 1 ? "s" : ""} ago`;
//     if (weeks > 0) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
//     if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
//     if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
//     if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
//     return `${seconds} second${seconds > 1 ? "s" : ""} ago`;
//   };

//   const posts = filteredPosts.map((post) => ({
//     id: post.id,
//     title: post.post_title,
//     user: {
//       name: post.author_name,
//       profileImage: post.profile_image
//         ? GeneralHelpers.getImageUrl(post.profile_image)
//         : GeneralHelpers.getAvatarPlaceholderUrl(),
//       username: post.username,
//       // timeAgo: GeneralHelpers.getTimeAgo(post.created_at),
//       timeAgo: timeAgoFormat(post.created_at),
//       visibility: post.visibility,
//     },
//     content: post.post_content,
//     image: post.post_image ? GeneralHelpers.getImageUrl(post.post_image) : "",
//     stats: {
//       likes: post.likes_count,
//       comments: post.comment_count,
//       shares: post.shares_count,
//     },
//   }));

//   const handleSearchChange = (e) => setSearchQuery(e.target.value); // Update search query

//   if (loading) return <Loader />;

//   return (
//     <div>
//       <Navbar />
//       <div className="bg-green/10 min-h-screen mt-[84px] sec-1">
//         {/* Search bar */}

//         <div className="px-6 md:px-20 flex flex-col gap-y-4 justify-start pt-8">
//         <h1 className="text-2xl font-semibold frank">Title</h1>
//           <input
//             type="text"
//             className="p-2 rounded-sm w-full max-w-lg bg-white text-sm text-black1/90 placeholder:text-lightgray/60"
//             placeholder="Search posts by title..."
//             value={searchQuery}
//             onChange={handleSearchChange}
//           />
//         </div>

//         <div className="flex flex-col md:flex-row px-6 md:px-20 mt-1 space-y-6 md:space-y-0 md:space-x-6">
//           {/** Left side */}
//           <div className="flex-1 space-y-6 md:mb-24 mt-5">
//             {posts.length > 0 ? (
//               <ForumPostList categoryPosts={posts} />
//             ) : (
//               <div className="text-center text-black1/90">No results found</div>
//             )}
//           </div>
//           {/** Right side (if needed for additional components) */}
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default ForumCategory;

// =======================================================

// import Navbar from "../components/Navbar";
// import ForumPostList from "../components/ForumPostList";
// import Footer from "../components/Footer";
// import { useParams, useLocation } from "react-router-dom";
// import { useEffect, useState } from "react";
// import GeneralHelpers from "../utils/general-helpers";
// import Loader from "../components/Loader";
// import axiosInstance from "../api/axios";
// import { useAuth } from "../hooks/useAuth";

// const ForumCategory = () => {
//   const { id } = useParams(); // Extract the category ID from the URL
//   const location = useLocation(); // Access the state passed via the Link component
//   const categoryTitle = location.state?.title || "Default Title"; // Get the category title or use a default

//   const [loading, setLoading] = useState(false);
//   const [categoryPosts, setCategoryPosts] = useState([]);
//   const [searchQuery, setSearchQuery] = useState(""); // State for search input
//   const { auth } = useAuth();

//   // Fetch posts when the component mounts or when `id` changes
//   async function fetchCategoryPosts(postId) {
//     setLoading(true);
//     try {
//       const response = await axiosInstance.get(`/categories/${postId}/posts/`);
//       setCategoryPosts(response.data);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     fetchCategoryPosts(id);
//   }, [id]);

//   // Format time ago
//   const timeAgoFormat = (dateString) => {
//     const now = new Date();
//     const pastDate = new Date(dateString);
//     const diffInMs = now - pastDate; // Difference in milliseconds

//     const seconds = Math.floor(diffInMs / 1000);
//     const minutes = Math.floor(seconds / 60);
//     const hours = Math.floor(minutes / 60);
//     const days = Math.floor(hours / 24);
//     const weeks = Math.floor(days / 7);
//     const months = Math.floor(days / 30);
//     const years = Math.floor(days / 365);

//     if (years > 0) return `${years} year${years > 1 ? "s" : ""} ago`;
//     if (months > 0) return `${months} month${months > 1 ? "s" : ""} ago`;
//     if (weeks > 0) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
//     if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
//     if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
//     if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
//     return `${seconds} second${seconds > 1 ? "s" : ""} ago`;
//   };

//   // Filter posts based on the search query
//   const filteredPosts = categoryPosts.filter((post) =>
//     post.post_title.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   // Format posts for display
//   const posts = filteredPosts.map((post) => ({
//     id: post.id,
//     title: post.post_title,
//     user: {
//       name: post.author_name,
//       profileImage: post.profile_image
//         ? GeneralHelpers.getImageUrl(post.profile_image)
//         : GeneralHelpers.getAvatarPlaceholderUrl(),
//       username: post.username,
//       timeAgo: timeAgoFormat(post.created_at),
//       visibility: post.visibility,
//     },
//     content: post.post_content,
//     image: post.post_image ? GeneralHelpers.getImageUrl(post.post_image) : "",
//     stats: {
//       likes: post.likes_count,
//       comments: post.comment_count,
//       shares: post.shares_count,
//     },
//   }));

//   // Update the search query
//   const handleSearchChange = (e) => setSearchQuery(e.target.value);

//   // Show loader while data is being fetched
//   if (loading) return <Loader />;

//   return (
//     <div>
//       <Navbar />
//       <div className="bg-green/10 min-h-screen mt-[84px] sec-1">
//         <div className="px-6 md:px-20 flex flex-col gap-y-4 justify-start pt-8">
//           {/* Display the category title */}
//           <h1 className="text-2xl font-bold frank">{categoryTitle}</h1>
//           <input
//             type="text"
//             className="p-2 rounded-sm w-full max-w-lg bg-white text-sm text-black1/90 placeholder:text-lightgray/60"
//             placeholder="Search posts by title..."
//             value={searchQuery}
//             onChange={handleSearchChange}
//           />
//         </div>
//         <div className="flex flex-col md:flex-row px-6 md:px-20 mt-1 space-y-6 md:space-y-0 md:space-x-6">
//           {/* Posts list */}
//           <div className="flex-1 space-y-6 md:mb-24 mt-5">
//             {posts.length > 0 ? (
//               <ForumPostList categoryPosts={posts} />
//             ) : (
//               <div className="text-center text-black1/90">No results found</div>
//             )}
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default ForumCategory;

// ============================== chat interface

// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import Loader from "../components/Loader";
// import axiosInstance from "../api/axios";
// import { useAuth } from "../hooks/useAuth";

// const ChatInterface = () => {
//   const { id } = useParams(); // Extract category ID from the URL
//   const navigate = useNavigate();
//   const { auth, logout } = useAuth(); // Use auth and logout

//   const [loading, setLoading] = useState(false);
//   const [posts, setPosts] = useState([]); // Store posts
//   const [newPost, setNewPost] = useState(""); // Store new post input
//   const [postTitle, setPostTitle] = useState(""); // Store post title
//   const [unauthorized, setUnauthorized] = useState(false); // Unauthorized state

//   // Fetch posts for the category
//   async function fetchPosts(chatId) {
//     setLoading(true);
//     try {
//       const response = await axiosInstance.get(`/categories/${chatId}/posts/`);
//       setPosts(response.data.reverse());
//     } catch (error) {
//       console.error("Error fetching posts:", error);
//     } finally {
//       setLoading(false);
//     }
//   }

//   // Handle sending a post
//   async function sendPost() {
//     if (!postTitle.trim() || !newPost.trim()) {
//       alert("Please enter both a title and content for your post");
//       return;
//     }

//     if (!auth.user || !auth.accessToken) {
//       alert("Please log in to create a post");
//       return;
//     }

//     const payload = {
//       category: id,
//       post_title: postTitle,
//       post_content: newPost,
//       post_image: null,
//       author_name: auth.user.name || "Anonymous",
//     };

//     try {
//       const response = await axiosInstance.post(`/api/forum/posts/`, payload, {
//         headers: {
//           Authorization: `Bearer ${auth.accessToken}`,
//           "Content-Type": "application/json",
//         },
//       });

//       setPosts((prev) => [response.data, ...prev]);
//       setPostTitle("");
//       setNewPost("");
//       setUnauthorized(false);
//     } catch (error) {
//       console.error("Error creating post:", error);

//       // Handle 401 Unauthorized
//       if (error.response?.status === 401) {
//         alert("Session expired. Please log in again.");
//         logout(); // Log out the user
//         navigate("/login"); // Redirect to login
//       } else {
//         alert("Failed to create post. Please try again.");
//       }
//     }
//   }

//   // Fetch posts when component mounts or category changes
//   useEffect(() => {
//     if (id) {
//       fetchPosts(id);
//     }
//   }, [id]);

//   // Show loading state
//   if (loading) return <Loader />;

//   return (
//     <div>
//       <Navbar />
//       <div className="bg-white w-[90%] mx-auto border h-[80vh] overflow-y-auto mt-[100px] flex flex-col justify-between px-6 md:p-3 my-20">
//         {/* Show post input only if authenticated */}
//         {auth.user ? (
//           <div className="mb-4">
//             <input
//               type="text"
//               value={postTitle}
//               onChange={(e) => setPostTitle(e.target.value)}
//               placeholder="Post Title"
//               className="w-full p-2 mb-2 border rounded-sm bg-white text-black1/90 placeholder:text-lightgray/60"
//             />
//             <div className="flex items-center gap-2">
//               <textarea
//                 value={newPost}
//                 onChange={(e) => setNewPost(e.target.value)}
//                 placeholder="Write your post content..."
//                 className="p-2 flex-1 border rounded-sm bg-white text-black1/90 placeholder:text-lightgray/60 h-24"
//               />
//               <button
//                 onClick={sendPost}
//                 className="p-2 bg-blue-500 text-white rounded-sm"
//               >
//                 Post
//               </button>
//             </div>
//           </div>
//         ) : (
//           <div className="text-center text-gray-700">
//             Please{" "}
//             <button
//               onClick={() => navigate("/login")}
//               className="text-blue-500 underline"
//             >
//               log in
//             </button>{" "}
//             to create a post.
//           </div>
//         )}

//         {/* Posts display */}
//         <div className="flex-1 overflow-y-auto space-y-4">
//           {posts.length > 0 ? (
//             posts.map((post) => (
//               <div key={post.id} className="border p-4 rounded-lg bg-gray-50">
//                 <h3 className="font-bold text-lg mb-2">{post.post_title}</h3>
//                 <div className="text-black1/90 mb-2">{post.post_content}</div>
//                 <div className="flex justify-between text-xs text-gray-500">
//                   <span>{post.author_name || "Anonymous"}</span>
//                   <span>{post.created_at}</span>
//                 </div>
//                 <div className="mt-2 flex items-center text-sm">
//                   <span className="mr-4">
//                     💬 Comments: {post.comment_count}
//                   </span>
//                   <span>❤️ Likes: {post.likes_count}</span>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="text-center text-black1/90">
//               No posts yet. Be the first to post!
//             </div>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default ChatInterface;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import axiosInstance from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import PostList from "../components/PostList2";
import CommunitySidebar from "../components/CommunitySidebar2";
import ImageModal from "../components/CommunityPostImangeModal";
import GeneralHelpers from "../utils/general-helpers";
import CommunitySidebarLatestNews from "../components/CommunitySidebarLatestNews";

const ChatInterface = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [postTitle, setPostTitle] = useState("");
  const [postImage, setPostImage] = useState(null);
  const [unauthorized, setUnauthorized] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  async function fetchPosts(chatId) {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/categories/${chatId}/posts/`);
      const postsWithImage = response.data.reverse().map((post) => {
        return {
          ...post,
          post_image: post.post_image
            ? GeneralHelpers.getImageUrl(post.post_image)
            : null,
        };
      });
      setPosts(postsWithImage);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  }

  async function sendPost() {
    // Check if either the title or content is provided
    if (!postTitle.trim() && !newPost.trim()) {
      alert("Please enter either a title or content for your post");
      return;
    }

    if (!auth.user || !auth.accessToken) {
      alert("Please log in to create a post");
      return;
    }

    const formData = new FormData();
    formData.append("category", id);
    formData.append("post_title", postTitle);
    formData.append("post_content", newPost);
    formData.append("author_name", auth.user.name || "Anonymous");

    if (postImage) {
      formData.append("post_image", postImage);
    }

    try {
      const response = await axiosInstance.post(`/api/forum/posts/`, formData, {
        headers: {
          Authorization: `Bearer ${auth.accessToken}`,
          "Content-Type": "multipart/form-data",
        },
      });

      const newPostWithImage = {
        ...response.data,
        post_image: response.data.post_image
          ? GeneralHelpers.getImageUrl(response.data.post_image)
          : null,
      };

      setPosts((prev) => [newPostWithImage, ...prev]);
      setPostTitle("");
      setNewPost("");
      setPostImage(null);
      setUnauthorized(false);
    } catch (error) {
      console.error("Error creating post:", error);

      if (error.response?.status === 401) {
        alert("Session expired. Please log in again.");
        logout();
        navigate("/login");
      } else {
        alert("Failed to create post. Please try again.");
      }
    }
  }

  async function likePost(postId) {
    try {
      const response = await axiosInstance.post(
        `/api/forum/posts/${postId}/like/`,
        null,
        {
          headers: {
            Authorization: `Bearer ${auth.accessToken}`,
          },
        }
      );
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId
            ? { ...post, likes_count: response.data.likes_count }
            : post
        )
      );
    } catch (error) {
      console.error("Error liking post:", error);
      alert("Failed to like the post. Please try again.");
    }
  }

  async function deletePost(postId) {
    if (!auth.user || !auth.accessToken) {
      alert("Please log in to delete a post");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      await axiosInstance.delete(`/api/forum/posts/${postId}/`, {
        headers: {
          Authorization: `Bearer ${auth.accessToken}`,
        },
      });

      setPosts((prev) => prev.filter((post) => post.id !== postId));
      alert("Post deleted successfully.");
    } catch (error) {
      console.error("Error deleting post:", error);

      if (error.response?.status === 401) {
        alert("Session expired. Please log in again.");
        logout();
        navigate("/login");
      } else {
        alert("Failed to delete the post. Please try again.");
      }
    }
  }

  useEffect(() => {
    if (id) {
      fetchPosts(id);
    }
  }, [id]);

  if (loading) return <Loader />;

  const openModal = (imageUrl) => {
    setSelectedImage(imageUrl);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage("");
  };

  return (
    <div>
      <Navbar />
      <div className="px-4 mt-[100px] flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="lg:w-[450px] w-full overflow-y-auto h-auto lg:h-screen">
          <CommunitySidebar
            auth={auth}
            navigate={navigate}
            postTitle={postTitle}
            setPostTitle={setPostTitle}
            newPost={newPost}
            setNewPost={setNewPost}
            postImage={postImage}
            setPostImage={setPostImage}
            sendPost={sendPost}
          />

          {/* Latest News Component */}
          <div className="mt-6 px-5 bg-gray-50 p-4 hidden lg:block">
            <CommunitySidebarLatestNews />
          </div>
        </div>

        {/* Post List */}
        <div className="flex-1 mt-4 lg:ml-6 lg:mt-0 overflow-y-auto h-auto lg:h-screen mb-5 bg-gray-50 p-5">
          {/* <PostList
            posts={posts}
            auth={auth}
            deletePost={deletePost}
            likePost={likePost}
            openModal={openModal}
          /> */}
          <PostList
            posts={posts}
            setPosts={setPosts}
            auth={auth}
            deletePost={deletePost}
            likePost={likePost}
            openModal={openModal}
          />
        </div>
      </div>

      <ImageModal
        isModalOpen={isModalOpen}
        selectedImage={selectedImage}
        closeModal={closeModal}
      />

      {/* <Footer /> */}
    </div>
  );
};

export default ChatInterface;
