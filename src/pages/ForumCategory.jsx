// import React, { useEffect, useState, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import Loader from "../components/Loader";
// import axiosInstance from "../api/axios";
// import { useAuth } from "../hooks/useAuth";
// import PostList from "../components/PostList2";
// import CommunitySidebar from "../components/CommunitySidebar2";
// import ImageModal from "../components/CommunityPostImangeModal";
// import GeneralHelpers from "../utils/general-helpers";
// import CommunitySidebarLatestNews from "../components/CommunitySidebarLatestNews";
// import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
// import PostUtils from "../components/CommunityPostUtils";
// import { RiSearchLine, RiCloseLine } from "react-icons/ri";
// import StockDetailChart2 from "../components/StockDetailChart2";
// import StockDetailsTechAnalysis from "../components/StockDetailsTechAnalysis";
// import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
// import TradingViewWidget from "../components/TradingViewWidget";

// const ChatInterface = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { auth, logout } = useAuth();

//   const [loading, setLoading] = useState(false);
//   const [posts, setPosts] = useState([]);
//   const [originalPosts, setOriginalPosts] = useState([]);
//   const [newPost, setNewPost] = useState("");
//   const [postTitle, setPostTitle] = useState("");
//   const [postImage, setPostImage] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [unauthorized, setUnauthorized] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedImage, setSelectedImage] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearchActive, setIsSearchActive] = useState(false);

//   const { newsData: contextNewsData } = useSidebarLatestNews();

//   const [stockDetailsData, setStockDetailsData] = useState(null);

//   // Create an instance of PostUtils methods
//   const { detectAndRenderContent } = PostUtils({
//     auth,
//     expandedPostComments: {},
//     setExpandedPostComments: () => {},
//     postComments: {},
//     setPostComments: () => {},
//     commentInputs: {},
//     setCommentInputs: () => {},
//     setPosts: () => {},
//   });

//   useEffect(() => {
//     if (contextNewsData) {
//       fetchStockDetails(contextNewsData);
//     }
//   }, [contextNewsData]);

//   const fetchStockDetails = async (hashtag) => {
//     try {
//       const response = await axiosInstance.get(
//         `/api/stock-details/${hashtag}/`,
//         {
//           headers: auth.accessToken
//             ? { Authorization: `Bearer ${auth.accessToken}` }
//             : {},
//         }
//       );
//       setStockDetailsData(response.data);
//     } catch (error) {
//       console.error("Error fetching stock details:", error);
//     }
//   };
//   async function fetchPosts(chatId) {
//     setLoading(true);
//     try {
//       const response = await axiosInstance.get(`/categories/${chatId}/posts/`);
//       const postsWithImage = response.data.reverse().map((post) => {
//         return {
//           ...post,
//           post_image: post.post_image
//             ? GeneralHelpers.getImageUrl(post.post_image)
//             : null,
//         };
//       });
//       setPosts(postsWithImage);
//       setOriginalPosts(postsWithImage);
//     } catch (error) {
//       console.error("Error fetching posts:", error);
//       toast.error("Failed to fetch posts");
//     } finally {
//       setLoading(false);
//     }
//   }

//   const filterPosts = (query) => {
//     const cleanedQuery = query.toLowerCase().trim();

//     if (!cleanedQuery) {
//       setSearchResults([]);
//       setPosts(originalPosts);
//       setIsSearchActive(false);
//       return;
//     }

//     const filteredPosts = originalPosts.filter((post) => {
//       // Convert all searchable fields to lowercase for case-insensitive search
//       const content = post.post_content ? post.post_content.toLowerCase() : "";
//       const title = post.post_title ? post.post_title.toLowerCase() : "";
//       const hashtags = (post.hashtags || []).map((tag) => tag.toLowerCase());
//       const authorName = post.author_name ? post.author_name.toLowerCase() : "";

//       // Check if the query matches any of the fields
//       return (
//         content.includes(cleanedQuery) ||
//         title.includes(cleanedQuery) ||
//         hashtags.some((tag) => tag.includes(cleanedQuery)) ||
//         authorName.includes(cleanedQuery)
//       );
//     });

//     setSearchResults(filteredPosts);
//     setPosts(filteredPosts);
//     setIsSearchActive(true);
//   };

//   const handleSearchChange = (e) => {
//     const query = e.target.value;
//     setSearchQuery(query);
//     filterPosts(query);
//   };

//   const clearSearch = () => {
//     setSearchQuery("");
//     setSearchResults([]);
//     setPosts(originalPosts);
//     setIsSearchActive(false);
//   };

//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       if (searchQuery.trim() === "") {
//         setPosts(originalPosts);
//       } else {
//         filterPosts(searchQuery);
//       }
//     }, 300);

//     return () => clearTimeout(delayDebounce);
//   }, [searchQuery, originalPosts]);

//   async function sendPost() {
//     // Check if either the title or content is provided
//     if (!postTitle.trim() || !newPost.trim()) {
//       toast.error("Please enter a title and content for your post");
//       return;
//     }

//     // Check if the user is authenticated
//     if (!auth.user || !auth.accessToken) {
//       toast.error("Please log in to create a post");
//       return;
//     }

//     // Extract hashtags from the post content
//     const { hashtags } = detectAndRenderContent(newPost);

//     console.log("Extracted Hashtags:", hashtags);

//     // Prepare form data
//     const formData = new FormData();
//     formData.append("category", id);
//     formData.append("post_title", postTitle);
//     formData.append("post_content", newPost);
//     formData.append("author_name", auth.user.name || "Anonymous");

//     // Ensure hashtags are sent correctly
//     formData.append("hashtags", JSON.stringify(hashtags));

//     // Attach the image if available
//     if (postImage) {
//       formData.append("post_image", postImage);
//     }

//     try {
//       // Send the POST request
//       const response = await axiosInstance.post("/api/forum/posts/", formData, {
//         headers: {
//           Authorization: `Bearer ${auth.accessToken}`,
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       // Handle the response
//       const newPostWithImage = {
//         ...response.data,
//         post_image: response.data.post_image
//           ? GeneralHelpers.getImageUrl(response.data.post_image)
//           : null,
//       };

//       // Update the posts state and reset the form
//       setPosts((prev) => [newPostWithImage, ...prev]);
//       setPostTitle("");
//       setNewPost("");
//       setPostImage(null);
//       setUnauthorized(false);

//       toast.success("Post created successfully!");
//     } catch (error) {
//       console.error("Error creating post:", error);

//       // Handle different error responses
//       if (error.response?.status === 401) {
//         toast.error("Session expired. Please log in again.");
//         logout();
//         navigate("/login");
//       } else {
//         toast.error("Failed to create post. Please try again.");
//       }
//     }
//   }

//   async function likePost(postId) {
//     try {
//       const response = await axiosInstance.post(
//         `/api/forum/posts/${postId}/like/`,
//         null,
//         {
//           headers: {
//             Authorization: `Bearer ${auth.accessToken}`,
//           },
//         }
//       );

//       const { status, likes_count } = response.data; // Extract status and likes_count

//       // Update the posts state with the new likes count
//       setPosts((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId ? { ...post, likes_count } : post
//         )
//       );

//       // Check the status and display the correct toast message
//       if (status === "liked") {
//         toast.success("Post liked!");
//       } else if (status === "unliked") {
//         toast.info("Post unliked!");
//       } else {
//         toast.warning("Unknown status received.");
//       }
//     } catch (error) {
//       console.error("Error liking/unliking post:", error);
//       toast.error("Failed to like/unlike the post. Please try again.");
//     }
//   }

//   async function deletePost(postId) {
//     if (!auth.user || !auth.accessToken) {
//       toast.error("Please log in to delete a post");
//       return;
//     }

//     if (!window.confirm("Are you sure you want to delete this post?")) {
//       return;
//     }

//     try {
//       await axiosInstance.delete(`/api/forum/posts/${postId}/`, {
//         headers: {
//           Authorization: `Bearer ${auth.accessToken}`,
//         },
//       });

//       setPosts((prev) => prev.filter((post) => post.id !== postId));
//       toast.success("Post deleted successfully.");
//     } catch (error) {
//       console.error("Error deleting post:", error);

//       if (error.response?.status === 401) {
//         toast.error("Session expired. Please log in again.");
//         logout();
//         navigate("/login");
//       } else {
//         toast.error("Failed to delete the post. Please try again.");
//       }
//     }
//   }

//   useEffect(() => {
//     if (id) {
//       fetchPosts(id);
//     }
//   }, [id]);

//   if (loading) return <Loader />;

//   const openModal = (imageUrl) => {
//     setSelectedImage(imageUrl);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedImage("");
//   };

//   return (
//     <div className="relative h-screen flex flex-col">
//       <Navbar />
//       <div className="flex flex-1 overflow-hidden px-2 lg:px-4 mt-[80px] flex-col lg:flex-row">
//         {/* Left Sidebar - Full Height and Scrollable */}
//         <div className="lg:w-[450px] w-full h-full overflow-y-auto pr-1 lg:pr-2 order-2 lg:order-1">
//           {/* Display Ticker Above the News */}
//           {stockDetailsData && (
//             <div className="bg-gray-50 p-4 rounded-sm mb-4">
//               <div className="flex items-center p-2 mb-5 bg-green text-white">
//                 <h1 className="text-xl font-bold">
//                   {stockDetailsData.stock_detail.stock_name}
//                 </h1>
//                 <span className="text-lg ">
//                   ({stockDetailsData.stock_detail.stock_ticker})
//                 </span>
//               </div>

//               <div className="pb-8">
//                 <TradingViewWidget
//                   ticker={`${stockDetailsData.stock_detail.tv_exchange}:${stockDetailsData.stock_detail.tv_ticker}`}
//                 />
//               </div>

//               <div className="pb-8">
//                 <StockDetailChart2
//                   ticker={`${stockDetailsData.stock_detail.tv_exchange}:${stockDetailsData.stock_detail.tv_ticker}`}
//                 />
//               </div>
//               <div className="">
//                 <StockDetailsTechAnalysis
//                   ticker={`${stockDetailsData.stock_detail.tv_exchange}:${stockDetailsData.stock_detail.tv_ticker}`}
//                 />
//               </div>
//             </div>
//           )}

//           <div className="bg-gray-50 p-4 mb-4">
//             <CommunitySidebarLatestNews />
//           </div>
//         </div>

//         {/* Right Side - Post List and Create Post */}
//         <div className="flex-1 lg:ml-2 h-full flex flex-col order-1 lg:order-2">
//           {/* Search Bar - Added to top of Post List */}
//           <div className="bg-gray-50 py-2 px-5 relative">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search posts by content, title, hashtags, or author"
//                 value={searchQuery}
//                 onChange={handleSearchChange}
//                 className="w-full p-2 pl-10 pr-20 border rounded placeholder:text-sm"
//               />
//               <RiSearchLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />

//               {/* Search Results Indicator */}
//               {isSearchActive && (
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
//                   <span className="bg-black text-white px-2 py-1 rounded text-xs">
//                     {searchResults.length} Results
//                   </span>
//                   <button
//                     onClick={clearSearch}
//                     className="bg-red-500 text-white px-2 py-1 rounded text-xs flex items-center"
//                   >
//                     <RiCloseLine className="mr-1" /> Clear
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Post List - Full Height */}
//           <div className="flex-1 overflow-y-auto bg-gray-50 p-5">
//             <PostList
//               posts={posts}
//               setPosts={setPosts}
//               auth={auth}
//               deletePost={deletePost}
//               likePost={likePost}
//               openModal={openModal}
//             />
//           </div>

//           {/* Create Post Section - Fixed Height */}
//           <div className="h-auto">
//             <div className="bg-white">
//               <CommunitySidebar
//                 auth={auth}
//                 navigate={navigate}
//                 postTitle={postTitle}
//                 setPostTitle={setPostTitle}
//                 newPost={newPost}
//                 setNewPost={setNewPost}
//                 postImage={postImage}
//                 setPostImage={setPostImage}
//                 sendPost={sendPost}
//                 setPosts={setPosts}
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       <ImageModal
//         isModalOpen={isModalOpen}
//         selectedImage={selectedImage}
//         closeModal={closeModal}
//       />
//     </div>
//   );
// };

// export default ChatInterface;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import axiosInstance from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import ImageModal from "../components/CommunityPostImangeModal";
import GeneralHelpers from "../utils/general-helpers";
import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
import PostUtils from "../components/CommunityPostUtils";
import CommunityChatInterfaceLeftSide from "../components/CommunityChatInterfaceLeftSide";
import CommunityChatInterfaceRightSide from "../components/CommunityChatInterfaceRightSide";

const ChatInterface = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { auth, logout } = useAuth();
  const { newsData: contextNewsData } = useSidebarLatestNews();

  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [originalPosts, setOriginalPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [postTitle, setPostTitle] = useState("");
  const [postImage, setPostImage] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [unauthorized, setUnauthorized] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [stockDetailsData, setStockDetailsData] = useState(null);

  const { detectAndRenderContent } = PostUtils({
    auth,
    expandedPostComments: {},
    setExpandedPostComments: () => {},
    postComments: {},
    setPostComments: () => {},
    commentInputs: {},
    setCommentInputs: () => {},
    setPosts: () => {},
  });

  useEffect(() => {
    if (contextNewsData) {
      fetchStockDetails(contextNewsData);
    }
  }, [contextNewsData]);

  const fetchStockDetails = async (hashtag) => {
    try {
      const response = await axiosInstance.get(
        `/api/stock-details/${hashtag}/`,
        {
          headers: auth.accessToken
            ? { Authorization: `Bearer ${auth.accessToken}` }
            : {},
        }
      );
      setStockDetailsData(response.data);
    } catch (error) {
      console.error("Error fetching stock details:", error);
    }
  };

  const fetchPosts = async (chatId) => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/categories/${chatId}/posts/`);
      const postsWithImage = response.data.reverse().map((post) => ({
        ...post,
        post_image: post.post_image
          ? GeneralHelpers.getImageUrl(post.post_image)
          : null,
      }));
      setPosts(postsWithImage);
      setOriginalPosts(postsWithImage);
    } catch (error) {
      console.error("Error fetching posts:", error);
      toast.error("Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  const filterPosts = (query) => {
    const cleanedQuery = query.toLowerCase().trim();

    if (!cleanedQuery) {
      setSearchResults([]);
      setPosts(originalPosts);
      setIsSearchActive(false);
      return;
    }

    const filteredPosts = originalPosts.filter((post) => {
      const content = post.post_content ? post.post_content.toLowerCase() : "";
      const title = post.post_title ? post.post_title.toLowerCase() : "";
      const hashtags = (post.hashtags || []).map((tag) => tag.toLowerCase());
      const authorName = post.author_name ? post.author_name.toLowerCase() : "";

      return (
        content.includes(cleanedQuery) ||
        title.includes(cleanedQuery) ||
        hashtags.some((tag) => tag.includes(cleanedQuery)) ||
        authorName.includes(cleanedQuery)
      );
    });

    setSearchResults(filteredPosts);
    setPosts(filteredPosts);
    setIsSearchActive(true);
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    filterPosts(query);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setPosts(originalPosts);
    setIsSearchActive(false);
  };

  const sendPost = async () => {
    if (!postTitle.trim() || !newPost.trim()) {
      toast.error("Please enter a title and content for your post");
      return;
    }

    if (!auth.user || !auth.accessToken) {
      toast.error("Please log in to create a post");
      return;
    }

    const { hashtags } = detectAndRenderContent(newPost);
    const formData = new FormData();
    formData.append("category", id);
    formData.append("post_title", postTitle);
    formData.append("post_content", newPost);
    formData.append("author_name", auth.user.name || "Anonymous");
    formData.append("hashtags", JSON.stringify(hashtags));

    if (postImage) {
      formData.append("post_image", postImage);
    }

    try {
      const response = await axiosInstance.post("/api/forum/posts/", formData, {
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
      toast.success("Post created successfully!");
    } catch (error) {
      console.error("Error creating post:", error);
      if (error.response?.status === 401) {
        toast.error("Session expired. Please log in again.");
        logout();
        navigate("/login");
      } else {
        toast.error("Failed to create post. Please try again.");
      }
    }
  };

  const likePost = async (postId) => {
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

      const { status, likes_count } = response.data;
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId ? { ...post, likes_count } : post
        )
      );

      if (status === "liked") {
        toast.success("Post liked!");
      } else if (status === "unliked") {
        toast.info("Post unliked!");
      } else {
        toast.warning("Unknown status received.");
      }
    } catch (error) {
      console.error("Error liking/unliking post:", error);
      toast.error("Failed to like/unlike the post. Please try again.");
    }
  };

  const deletePost = async (postId) => {
    if (!auth.user || !auth.accessToken) {
      toast.error("Please log in to delete a post");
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
      toast.success("Post deleted successfully.");
    } catch (error) {
      console.error("Error deleting post:", error);
      if (error.response?.status === 401) {
        toast.error("Session expired. Please log in again.");
        logout();
        navigate("/login");
      } else {
        toast.error("Failed to delete the post. Please try again.");
      }
    }
  };

  useEffect(() => {
    if (id) {
      fetchPosts(id);
    }
  }, [id]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchQuery.trim() === "") {
        setPosts(originalPosts);
      } else {
        filterPosts(searchQuery);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, originalPosts]);

  const openModal = (imageUrl) => {
    setSelectedImage(imageUrl);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage("");
  };

  if (loading) return <Loader />;

  return (
    <div className="relative h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden px-2 lg:px-4 mt-[80px] flex-col lg:flex-row">
        <CommunityChatInterfaceLeftSide stockDetailsData={stockDetailsData} />
        <CommunityChatInterfaceRightSide
          searchQuery={searchQuery}
          handleSearchChange={handleSearchChange}
          isSearchActive={isSearchActive}
          searchResults={searchResults}
          clearSearch={clearSearch}
          posts={posts}
          setPosts={setPosts}
          auth={auth}
          deletePost={deletePost}
          likePost={likePost}
          openModal={openModal}
          navigate={navigate}
          postTitle={postTitle}
          setPostTitle={setPostTitle}
          newPost={newPost}
          setNewPost={setNewPost}
          postImage={postImage}
          setPostImage={setPostImage}
          sendPost={sendPost}
        />
      </div>

      <ImageModal
        isModalOpen={isModalOpen}
        selectedImage={selectedImage}
        closeModal={closeModal}
      />
    </div>
  );
};

export default ChatInterface;
