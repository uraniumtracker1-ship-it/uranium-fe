// import { useEffect, useState } from "react";
// // import ForumRightScientists from "../components/CategoryForm";
// import Navbar from "../components/Navbar";
// import GeneralHelpers from "../utils/general-helpers";
// import Loader from "../components/Loader";
// import axiosInstance from "../api/axios";
// import ImageModal from "../components/CommunityPostImangeModal";
// import CommunityChatInterfaceLeftSide from "../components/CommunityChatInterfaceLeftSide";
// import CommunityChatInterfaceRightSide from "../components/CommunityChatInterfaceRightSide";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../hooks/useAuth";
// import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
// import PostUtils from "../components/CommunityPostUtils";
// import axios from "axios";
// import { useCommunityPostUtils } from "../context/CommunityPostUtilsContext";

// const Forum = () => {
//   const navigate = useNavigate();
//   const { auth, logout } = useAuth();
//   const { newsData: contextNewsData = [] } = useSidebarLatestNews() || {};
//   const { postCommentData: contextPostData = [] } =
//     useCommunityPostUtils() || {};

//   const [loading, setLoading] = useState(false);
//   const [posts, setPosts] = useState([]);
//   const [originalPosts, setOriginalPosts] = useState([]);
//   const [newPost, setNewPost] = useState("");
//   const [postTitle, setPostTitle] = useState("");
//   const [postImage, setPostImage] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedImage, setSelectedImage] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearchActive, setIsSearchActive] = useState(false);
//   const [stockDetailsData, setStockDetailsData] = useState(null);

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

//     if (contextPostData) {
//       fetchPosts(false);
//     }
//   }, [contextNewsData, contextPostData]);

//   const fetchStockDetails = async (hashtag) => {
//     if (
//       (Array.isArray(hashtag) && hashtag.length === 0) ||
//       !hashtag ||
//       (typeof hashtag === "object" && Object.keys(hashtag).length === 0)
//     ) {
//       console.log("hashtag is empty");
//     } else {
//       try {
//         const response = await axiosInstance.get(
//           `/api/stock-details/${hashtag.toUpperCase()}/`,
//           {
//             headers: auth.accessToken
//               ? { Authorization: `Bearer ${auth.accessToken}` }
//               : {},
//           }
//         );
//         setStockDetailsData(response.data);
//       } catch (error) {
//         console.error("Error fetching stock details:", error);
//         setStockDetailsData([]);
//       }
//     }
//   };

//   // const fetchPosts = async () => {
//   //   setLoading(true);
//   //   try {
//   //     const response = await axios.get(
//   //       "https://web-production-d96b.up.railway.app/api/forum/posts/"
//   //     );

//   //     console.log("respopnse ------- ", response);

//   //     const postsWithImage = response.data.reverse().map((post) => ({
//   //       ...post,
//   //       post_image: post.post_image
//   //         ? GeneralHelpers.getImageUrl(post.post_image)
//   //         : null,
//   //     }));

//   //     setPosts(postsWithImage);
//   //     setOriginalPosts(postsWithImage);
//   //   } catch (error) {
//   //     console.error("Error fetching posts:", error);
//   //     toast.error("Failed to fetch posts");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   const fetchPosts = async (loader = true) => {
//     loader && setLoading(true);
//     try {
//       const response = await axios.get(
//         "https://web-production-d96b.up.railway.app/api/forum/posts/"
//       );

//       console.log("response ------- ", response);

//       const postsWithImage = response.data.reverse().map((post) => ({
//         ...post,
//         post_image: post.post_image,
//       }));

//       setPosts(postsWithImage);
//       setOriginalPosts(postsWithImage);
//     } catch (error) {
//       console.error("Error fetching posts:", error);
//       toast.error("Failed to fetch posts");
//     } finally {
//       loader && setLoading(false);
//     }
//   };

//   const filterPosts = (query) => {
//     const cleanedQuery = query.toLowerCase().trim();

//     if (!cleanedQuery) {
//       setSearchResults([]);
//       setPosts(originalPosts);
//       setIsSearchActive(false);
//       return;
//     }

//     const filteredPosts = originalPosts.filter((post) => {
//       const content = post.post_content ? post.post_content.toLowerCase() : "";
//       const title = post.post_title ? post.post_title.toLowerCase() : "";
//       const hashtags = (post.hashtags || []).map((tag) => tag.toLowerCase());
//       const authorName = post.author_name ? post.author_name.toLowerCase() : "";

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
//     fetchStockDetails(query);
//   };

//   const clearSearch = () => {
//     setSearchQuery("");
//     setSearchResults([]);
//     setPosts(originalPosts);
//     setIsSearchActive(false);
//   };

//   const sendPost = async () => {
//     if (!postTitle.trim() && !newPost.trim()) {
//       toast.error("Please enter a title and content for your post");
//       return;
//     }

//     if (!auth.user || !auth.accessToken) {
//       toast.error("Please log in to create a post");
//       return;
//     }

//     const { hashtags } = detectAndRenderContent(newPost);
//     const formData = new FormData();
//     formData.append("post_title", postTitle);
//     formData.append("post_content", newPost);
//     formData.append("author_name", auth.user.name || "Anonymous");
//     formData.append("hashtags", JSON.stringify(hashtags));

//     if (postImage) {
//       formData.append("post_image", postImage);
//     }

//     console.log(postImage);

//     try {
//       const response = await axiosInstance.post("/api/forum/posts/", formData, {
//         headers: {
//           Authorization: `Bearer ${auth.accessToken}`,
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       const newPostWithImage = {
//         ...response.data,
//         post_image: response.data.post_image
//           ? GeneralHelpers.getImageUrl(response.data.post_image)
//           : null,
//       };

//       const updatedResult = [newPostWithImage, ...originalPosts];
//       setOriginalPosts(updatedResult);
//       setPosts(updatedResult);
//       setPostTitle("");
//       setNewPost("");
//       setPostImage(null);
//       toast.success("Post created successfully!");
//     } catch (error) {
//       console.error("Error creating post:", error);
//       if (error.response?.status === 401) {
//         toast.error("Session expired. Please log in again.");
//         logout();
//         navigate("/login");
//       } else {
//         toast.error("Failed to create post. Please try again.");
//       }
//     }
//   };

//   const likePost = async (postId) => {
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

//       const { status, likes_count } = response.data;
//       setPosts(
//         originalPosts.map((post) =>
//           post.id === postId ? { ...post, likes_count } : post
//         )
//       );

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
//   };

//   // const deletePost = async (postId) => {
//   //   if (!auth.user || !auth.accessToken) {
//   //     toast.error("Please log in to delete a post");
//   //     return;
//   //   }

//   //   if (!window.confirm("Are you sure you want to delete this post?")) {
//   //     return;
//   //   }

//   //   try {
//   //     await axiosInstance.delete(`/api/forum/posts/${postId}/`, {
//   //       headers: {
//   //         Authorization: `Bearer ${auth.accessToken}`,
//   //       },
//   //     });

//   //     setPosts((prev) => prev.filter((post) => post.id !== postId));
//   //     toast.success("Post deleted successfully.");
//   //   } catch (error) {
//   //     console.error("Error deleting post:", error);
//   //     if (error.response?.status === 401) {
//   //       toast.error("Session expired. Please log in again.");
//   //       logout();
//   //       navigate("/login");
//   //     } else {
//   //       toast.error("Failed to delete the post. Please try again.");
//   //     }
//   //   }
//   // };
//   const deletePost = async (postId) => {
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

//       // Update both posts and originalPosts states
//       setPosts((prev) => prev.filter((post) => post.id !== postId));
//       setOriginalPosts((prev) => prev.filter((post) => post.id !== postId));

//       // If there's an active search, update search results too
//       if (isSearchActive) {
//         setSearchResults((prev) => prev.filter((post) => post.id !== postId));
//       }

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
//   };

//   useEffect(() => {
//     fetchPosts();
//   }, []);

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

//   const openModal = (imageUrl) => {
//     setSelectedImage(imageUrl);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedImage("");
//   };

//   if (loading) return <Loader />;

//   return (
//     <div className="relative h-screen flex flex-col">
//       <Navbar />
//       <div className="flex flex-1 overflow-hidden px-2 lg:px-4 mt-[80px] flex-col lg:flex-row">
//         <CommunityChatInterfaceLeftSide stockDetailsData={stockDetailsData} />
//         <CommunityChatInterfaceRightSide
//           searchQuery={searchQuery}
//           handleSearchChange={handleSearchChange}
//           isSearchActive={isSearchActive}
//           searchResults={searchResults}
//           clearSearch={clearSearch}
//           posts={posts.length > 0 ? posts : originalPosts}
//           setPosts={setPosts}
//           auth={auth}
//           deletePost={deletePost}
//           likePost={likePost}
//           openModal={openModal}
//           navigate={navigate}
//           postTitle={postTitle}
//           setPostTitle={setPostTitle}
//           newPost={newPost}
//           setNewPost={setNewPost}
//           postImage={postImage}
//           setPostImage={setPostImage}
//           sendPost={sendPost}
//         />
//       </div>

//       <ImageModal
//         isModalOpen={isModalOpen}
//         selectedImage={selectedImage}
//         closeModal={closeModal}
//       />
//     </div>
//   );
// };

// export default Forum;

// Forum.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import GeneralHelpers from "../utils/general-helpers";
import Loader from "../components/Loader";
import axiosInstance from "../api/axios";
import ImageModal from "../components/CommunityPostImangeModal";
import CommunityChatInterfaceLeftSide from "../components/CommunityChatInterfaceLeftSide";
import CommunityChatInterfaceRightSide from "../components/CommunityChatInterfaceRightSide";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
import PostUtils from "../components/CommunityPostUtils";
import axios from "axios";
import { useCommunityPostUtils } from "../context/CommunityPostUtilsContext";
import UraniumCategoriesSidebar from "../components/UraniumCategoriesSidebar";

const Forum = () => {
  const navigate = useNavigate();
  const { auth, logout } = useAuth();
  const { newsData: contextNewsData = [] } = useSidebarLatestNews() || {};
  const { postCommentData: contextPostData = [] } =
    useCommunityPostUtils() || {};

  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [originalPosts, setOriginalPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [postTitle, setPostTitle] = useState("");
  const [postImage, setPostImage] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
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
    setPosts,
  });

  const fetchStockDetails = async (identifier, type = "hashtag") => {
    if (
      (Array.isArray(identifier) && identifier.length === 0) ||
      !identifier ||
      (typeof identifier === "object" && Object.keys(identifier).length === 0)
    ) {
      console.log("identifier is empty");
      return;
    }

    try {
      // Remove $ if it's a cashtag
      const cleanIdentifier =
        type === "cashtag" ? identifier.replace("$", "") : identifier;

      const response = await axiosInstance.get(
        `/api/stock-details/${cleanIdentifier.toUpperCase()}/`,
        {
          headers: auth.accessToken
            ? { Authorization: `Bearer ${auth.accessToken}` }
            : {},
        }
      );
      setStockDetailsData(response.data);
    } catch (error) {
      console.error("Error fetching stock details:", error);
      setStockDetailsData([]);
    }
  };

  // Update useEffect to handle both hashtags and cashtags
  useEffect(() => {
    if (contextNewsData) {
      if (contextNewsData.startsWith("$")) {
        fetchStockDetails(contextNewsData, "cashtag");
      } else {
        fetchStockDetails(contextNewsData);
      }
    }

    if (contextPostData) {
      fetchPosts(false);
    }
  }, [contextNewsData, contextPostData]);

  const fetchPosts = async (loader = true) => {
    loader && setLoading(true);
    try {
      const response = await axios.get(
        "https://web-production-d96b.up.railway.app/api/forum/posts/"
      );

      const postsWithImage = response.data.reverse().map((post) => ({
        ...post,
        post_image: post.post_image,
      }));

      setPosts(postsWithImage);
      setOriginalPosts(postsWithImage);
    } catch (error) {
      console.error("Error fetching posts:", error);
      toast.error("Failed to fetch posts");
    } finally {
      loader && setLoading(false);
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
      const content = post.post_content?.toLowerCase() || "";
      const title = post.post_title?.toLowerCase() || "";
      const hashtags = (post.hashtags || []).map((tag) => tag.toLowerCase());
      const cashtags = (post.cashtags || []).map((tag) => tag.toLowerCase());
      const authorName = post.author_name?.toLowerCase() || "";

      return (
        content.includes(cleanedQuery) ||
        title.includes(cleanedQuery) ||
        hashtags.some((tag) => tag.includes(cleanedQuery)) ||
        cashtags.some((tag) => tag.includes(cleanedQuery)) ||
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

    // Check if query is a cashtag
    if (query.startsWith("$")) {
      fetchStockDetails(query.slice(1), "cashtag");
    } else {
      fetchStockDetails(query);
    }
  };

  // const sendPost = async () => {
  //   if (!postTitle.trim() && !newPost.trim()) {
  //     toast.error("Please enter a title and content for your post");
  //     return;
  //   }

  //   if (!auth.user || !auth.accessToken) {
  //     toast.error("Please log in to create a post");
  //     return;
  //   }

  //   const { hashtags, cashtags } = detectAndRenderContent(newPost);
  //   const formData = new FormData();
  //   formData.append("post_title", postTitle);
  //   formData.append("post_content", newPost);
  //   formData.append("author_name", auth.user.name || "Anonymous");
  //   formData.append("hashtags", JSON.stringify(hashtags));
  //   formData.append("cashtags", JSON.stringify(cashtags));

  //   if (postImage) {
  //     formData.append("post_image", postImage);
  //   }

  //   try {
  //     const response = await axiosInstance.post(
  //       "/api/forum/posts/create/",
  //       formData,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${auth.accessToken}`,
  //           "Content-Type": "multipart/form-data",
  //         },
  //       }
  //     );

  //     const newPostWithImage = {
  //       ...response.data,
  //       post_image: response.data.post_image
  //         ? GeneralHelpers.getImageUrl(response.data.post_image)
  //         : null,
  //     };

  //     const updatedResult = [newPostWithImage, ...originalPosts];
  //     setOriginalPosts(updatedResult);
  //     setPosts(updatedResult);
  //     setPostTitle("");
  //     setNewPost("");
  //     setPostImage(null);
  //     toast.success("Post created successfully!");
  //   } catch (error) {
  //     console.error("Error creating post:", error);
  //     if (error.response?.status === 401) {
  //       toast.error("Session expired. Please log in again.");
  //       logout();
  //       navigate("/login");
  //     } else {
  //       toast.error("Failed to create post. Please try again.");
  //     }
  //   }
  // };
  const sendPost = async () => {
    if (!postTitle.trim() && !newPost.trim()) {
      toast.error("Please enter a title and content for your post");
      return;
    }

    if (!auth.user || !auth.accessToken) {
      toast.error("Please log in to create a post");
      return;
    }

    const { hashtags, cashtags } = detectAndRenderContent(newPost);
    const formData = new FormData();
    formData.append("post_title", postTitle);
    formData.append("post_content", newPost);
    formData.append("author_name", auth.user.name || "Anonymous");
    formData.append("hashtags", JSON.stringify(hashtags));
    formData.append("cashtags", JSON.stringify(cashtags));

    if (postImage) {
      formData.append("post_image", postImage);
    }

    try {
      // Capture current timestamp
      const createdAt = new Date().toISOString();
      console.log(`Post created locally at: ${createdAt}`); // Log creation time

      const response = await axiosInstance.post(
        "/api/forum/posts/create/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${auth.accessToken}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const newPostWithImage = {
        ...response.data,
        created_at: createdAt, // Add local timestamp if not provided by the backend
        post_image: response.data.post_image
          ? GeneralHelpers.getImageUrl(response.data.post_image)
          : null,
      };

      const updatedResult = [newPostWithImage, ...originalPosts];
      setOriginalPosts(updatedResult);
      setPosts(updatedResult);
      setPostTitle("");
      setNewPost("");
      setPostImage(null);

      // Log the post time from the server if available
      if (response.data.created_at) {
        console.log(`Post confirmed by server at: ${response.data.created_at}`);
      }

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

  // Rest of the component remains the same...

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
      setPosts(
        originalPosts.map((post) =>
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

  // const deletePost = async (postId) => {
  //   if (!auth.user || !auth.accessToken) {
  //     toast.error("Please log in to delete a post");
  //     return;
  //   }

  //   if (!window.confirm("Are you sure you want to delete this post?")) {
  //     return;
  //   }

  //   try {
  //     await axiosInstance.delete(`/api/forum/posts/${postId}/`, {
  //       headers: {
  //         Authorization: `Bearer ${auth.accessToken}`,
  //       },
  //     });

  //     setPosts((prev) => prev.filter((post) => post.id !== postId));
  //     toast.success("Post deleted successfully.");
  //   } catch (error) {
  //     console.error("Error deleting post:", error);
  //     if (error.response?.status === 401) {
  //       toast.error("Session expired. Please log in again.");
  //       logout();
  //       navigate("/login");
  //     } else {
  //       toast.error("Failed to delete the post. Please try again.");
  //     }
  //   }
  // };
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

      // Update both posts and originalPosts states
      setPosts((prev) => prev.filter((post) => post.id !== postId));
      setOriginalPosts((prev) => prev.filter((post) => post.id !== postId));

      // If there's an active search, update search results too
      if (isSearchActive) {
        setSearchResults((prev) => prev.filter((post) => post.id !== postId));
      }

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
    fetchPosts();
  }, []);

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

        {/* <CommunityChatInterfaceLeftSide
          stockDetailsData={stockDetailsData}
          onStockFilter={(cashtag) => {
            const postsWithCashtag = originalPosts.filter((post) =>
              post.cashtags?.includes(cashtag.toLowerCase())
            );
            setPosts(postsWithCashtag);
            setSearchQuery(cashtag);
            setIsSearchActive(true);
          }}
        /> */}
        {/* <CommunityChatInterfaceLeftSide
          stockDetailsData={stockDetailsData}
          onStockFilter={(cashtag) => {
            const postsWithCashtag = originalPosts.filter((post) =>
              post.cashtags?.includes(cashtag.toLowerCase())
            );
            console.log(postsWithCashtag);
            if (postsWithCashtag.length === 0) {
              // If no posts found, set an empty array but with a special flag
              se tPosts([]);
              setSearchQuery(cashtag);
              setIsSearchActive(true);
            } else {
              setPosts(postsWithCashtag);
              setSearchQuery(cashtag);
              setIsSearchActive(true);
            }
          }}
        /> */}

        <CommunityChatInterfaceRightSide
          searchQuery={searchQuery}
          handleSearchChange={handleSearchChange}
          isSearchActive={isSearchActive}
          searchResults={searchResults}
          clearSearch={() => {
            setSearchQuery("");
            setSearchResults([]);
            setPosts(originalPosts);
            setIsSearchActive(false);
            setStockDetailsData(null);
          }}
          posts={posts.length > 0 ? posts : originalPosts}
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
        <UraniumCategoriesSidebar
          onCategoryClick={(hashtag) => {
            const postsWithHashtag = originalPosts.filter((post) =>
              post.hashtags?.includes(hashtag.toLowerCase())
            );
            setPosts(postsWithHashtag);
            setSearchQuery(`#${hashtag}`);
            setIsSearchActive(true);
          }}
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

export default Forum;
