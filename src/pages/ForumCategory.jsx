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

import Navbar from "../components/Navbar";
import ForumPostList from "../components/ForumPostList";
import Footer from "../components/Footer";
import { useParams, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import GeneralHelpers from "../utils/general-helpers";
import Loader from "../components/Loader";
import axiosInstance from "../api/axios";
import { useAuth } from "../hooks/useAuth";

const ForumCategory = () => {
  const { id } = useParams(); // Extract the category ID from the URL
  const location = useLocation(); // Access the state passed via the Link component
  const categoryTitle = location.state?.title || "Default Title"; // Get the category title or use a default

  const [loading, setLoading] = useState(false);
  const [categoryPosts, setCategoryPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // State for search input
  const { auth } = useAuth();

  // Fetch posts when the component mounts or when `id` changes
  async function fetchCategoryPosts(postId) {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/categories/${postId}/posts/`);
      setCategoryPosts(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategoryPosts(id);
  }, [id]);

  // Format time ago
  const timeAgoFormat = (dateString) => {
    const now = new Date();
    const pastDate = new Date(dateString);
    const diffInMs = now - pastDate; // Difference in milliseconds

    const seconds = Math.floor(diffInMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (years > 0) return `${years} year${years > 1 ? "s" : ""} ago`;
    if (months > 0) return `${months} month${months > 1 ? "s" : ""} ago`;
    if (weeks > 0) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
    if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    return `${seconds} second${seconds > 1 ? "s" : ""} ago`;
  };

  // Filter posts based on the search query
  const filteredPosts = categoryPosts.filter((post) =>
    post.post_title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Format posts for display
  const posts = filteredPosts.map((post) => ({
    id: post.id,
    title: post.post_title,
    user: {
      name: post.author_name,
      profileImage: post.profile_image
        ? GeneralHelpers.getImageUrl(post.profile_image)
        : GeneralHelpers.getAvatarPlaceholderUrl(),
      username: post.username,
      timeAgo: timeAgoFormat(post.created_at),
      visibility: post.visibility,
    },
    content: post.post_content,
    image: post.post_image ? GeneralHelpers.getImageUrl(post.post_image) : "",
    stats: {
      likes: post.likes_count,
      comments: post.comment_count,
      shares: post.shares_count,
    },
  }));

  // Update the search query
  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  // Show loader while data is being fetched
  if (loading) return <Loader />;

  return (
    <div>
      <Navbar />
      <div className="bg-green/10 min-h-screen mt-[84px] sec-1">
        <div className="px-6 md:px-20 flex flex-col gap-y-4 justify-start pt-8">
          {/* Display the category title */}
          <h1 className="text-2xl font-bold frank">{categoryTitle}</h1>
          <input
            type="text"
            className="p-2 rounded-sm w-full max-w-lg bg-white text-sm text-black1/90 placeholder:text-lightgray/60"
            placeholder="Search posts by title..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        <div className="flex flex-col md:flex-row px-6 md:px-20 mt-1 space-y-6 md:space-y-0 md:space-x-6">
          {/* Posts list */}
          <div className="flex-1 space-y-6 md:mb-24 mt-5">
            {posts.length > 0 ? (
              <ForumPostList categoryPosts={posts} />
            ) : (
              <div className="text-center text-black1/90">No results found</div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ForumCategory;
