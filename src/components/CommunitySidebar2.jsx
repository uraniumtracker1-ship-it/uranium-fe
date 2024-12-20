// import React, { useState, useEffect } from "react";
// import {
//   RiAddLine,
//   RiSendPlaneFill,
//   RiImageAddLine,
//   RiCloseLine,
//   RiSearchLine,
// } from "react-icons/ri";
// import axiosInstance from "../api/axios";
// import GeneralHelpers from "../utils/general-helpers";
// import { useParams } from "react-router-dom";
// import { toast } from "react-toastify";

// const CommunitySidebar = ({
//   auth,
//   navigate,
//   postTitle,
//   setPostTitle,
//   newPost,
//   setNewPost,
//   postImage,
//   setPostImage,
//   sendPost,
//   setPosts,
// }) => {
//   const { id } = useParams();
//   const [searchQuery, setSearchQuery] = useState("");
//   const [originalPosts, setOriginalPosts] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Function to fetch all posts
//   const fetchAllPosts = async () => {
//     try {
//       setLoading(true);
//       const response = await axiosInstance.get(`/categories/${id}/posts/`);
//       const postsWithImage = response.data.reverse().map((post) => ({
//         ...post,
//         post_image: post.post_image
//           ? GeneralHelpers.getImageUrl(post.post_image)
//           : null,
//       }));
//       setOriginalPosts(postsWithImage);
//       setPosts(postsWithImage);
//     } catch (error) {
//       console.error("Error fetching posts:", error);
//       toast.error("Failed to fetch posts. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (id) {
//       fetchAllPosts();
//     }
//   }, [id]);

//   const handleHashtagSearch = async (query) => {
//     const cleanedQuery = query.replace(/^#/, "").trim();

//     if (!cleanedQuery) {
//       setPosts(originalPosts);
//       setSearchQuery("");
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await axiosInstance.get(
//         `/api/forum/posts/?hashtag=${cleanedQuery}`,
//         {
//           headers: auth.accessToken
//             ? { Authorization: `Bearer ${auth.accessToken}` }
//             : {},
//         }
//       );

//       const postsWithImage = response.data.map((post) => ({
//         ...post,
//         post_image: post.post_image
//           ? GeneralHelpers.getImageUrl(post.post_image)
//           : null,
//       }));

//       setPosts(postsWithImage);
//     } catch (error) {
//       console.error("Error searching posts:", error);
//       setPosts(originalPosts);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       if (searchQuery.trim() === "") {
//         setPosts(originalPosts);
//       } else {
//         handleHashtagSearch(searchQuery);
//       }
//     }, 500);

//     return () => clearTimeout(delayDebounce);
//   }, [searchQuery, originalPosts]);

//   const handleSearchQueryChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   return (
//     <div className="w-full p-4  bg-gray-50">
//       {/* Post Creation Section */}
//       {auth.user ? (
//         <div className="space-y-2">
//           {/* Combined Inputs and Buttons in One Line */}
//           <div className="flex items-center space-x-2">
//             {/* Post Title */}
//             <input
//               type="text"
//               placeholder="Post Title"
//               value={postTitle}
//               onChange={(e) => setPostTitle(e.target.value)}
//               className="flex-grow h-10 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green placeholder:text-gray-500 text-sm"
//             />

//             {/* Post Content */}
//             <textarea
//               placeholder="Content"
//               value={newPost}
//               onChange={(e) => setNewPost(e.target.value)}
//               className="flex-grow h-10 p-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-1 focus:ring-green placeholder:text-gray-500 text-sm"
//             />

//             {/* Attach Image */}
//             <label className="cursor-pointer  transition-colors duration-300 p-1 rounded-md">
//               <input
//                 type="file"
//                 className="hidden"
//                 onChange={(e) => {
//                   const file = e.target.files[0];
//                   const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
//                   const maxSize = 5 * 1024 * 1024;

//                   if (!allowedTypes.includes(file.type)) {
//                     toast.error(
//                       "Invalid file type. Please upload JPEG, PNG, or GIF."
//                     );
//                     return;
//                   }
//                   if (file.size > maxSize) {
//                     toast.error("File is too large. Maximum size is 5MB.");
//                     return;
//                   }
//                   setPostImage(file);
//                 }}
//               />
//               <div className="  rounded-md text-gray-600 hover:text-green transition-colors">
//                 <RiImageAddLine className="w-6 h-6" />
//               </div>
//             </label>

//             {/* Post Button */}
//             <button
//               onClick={sendPost}
//               className="bg-green hover:bg-green2 text-white p-2 rounded-sm flex items-center justify-center space-x-1 text-sm"
//             >
//               <RiSendPlaneFill className="w-4 h-4" />
//               <span>Post</span>
//             </button>
//           </div>

//           {/* Image Preview */}
//           {postImage && (
//             <div className="relative mt-2">
//               <img
//                 src={URL.createObjectURL(postImage)}
//                 alt="Preview"
//                 className="w-full h-24 object-cover rounded-md shadow-md"
//               />
//               <button
//                 onClick={() => setPostImage(null)}
//                 className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full transition-colors duration-300"
//               >
//                 <RiCloseLine className="w-4 h-4" />
//               </button>
//             </div>
//           )}
//         </div>
//       ) : (
//         <div className="text-center bg-gray-50 p-4 rounded-lg border border-gray-200">
//           <p className="mb-2 text-sm text-gray-700">
//             Please log in to create a post
//           </p>
//           <button
//             onClick={() => navigate("/login")}
//             className="bg-green text-white px-4 py-2 rounded-sm hover:bg-green2 text-sm transition-colors duration-300"
//           >
//             Log In
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CommunitySidebar;

import React, { useState, useEffect } from "react";
import {
  RiAddLine,
  RiSendPlaneFill,
  RiImageAddLine,
  RiCloseLine,
  RiSearchLine,
} from "react-icons/ri";
import axiosInstance from "../api/axios";
import GeneralHelpers from "../utils/general-helpers";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

const CommunitySidebar = ({
  auth,
  navigate,
  newPost,
  setNewPost,
  postImage,
  setPostImage,
  sendPost,
  setPosts,
}) => {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [originalPosts, setOriginalPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Function to fetch all posts
  const fetchAllPosts = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/categories/${id}/posts/`);
      const postsWithImage = response.data.reverse().map((post) => ({
        ...post,
        post_image: post.post_image
          ? GeneralHelpers.getImageUrl(post.post_image)
          : null,
      }));
      setOriginalPosts(postsWithImage);
      setPosts(postsWithImage);
    } catch (error) {
      console.error("Error fetching posts:", error);
      toast.error("Failed to fetch posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchAllPosts();
    }
  }, [id]);

  const handleHashtagSearch = async (query) => {
    const cleanedQuery = query.replace(/^#/, "").trim();

    if (!cleanedQuery) {
      setPosts(originalPosts);
      setSearchQuery("");
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `/api/forum/posts/?hashtag=${cleanedQuery}`,
        {
          headers: auth.accessToken
            ? { Authorization: `Bearer ${auth.accessToken}` }
            : {},
        }
      );

      const postsWithImage = response.data.map((post) => ({
        ...post,
        post_image: post.post_image
          ? GeneralHelpers.getImageUrl(post.post_image)
          : null,
      }));

      setPosts(postsWithImage);
    } catch (error) {
      console.error("Error searching posts:", error);
      setPosts(originalPosts);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchQuery.trim() === "") {
        setPosts(originalPosts);
      } else {
        handleHashtagSearch(searchQuery);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, originalPosts]);

  const handleSearchQueryChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="w-full p-4 bg-gray-50">
      {/* Post Creation Section */}
      {auth.user ? (
        <div className="space-y-2">
          {/* Combined Inputs and Buttons in One Line */}
          <div className="flex items-center space-x-2">
            {/* Post Content */}
            <textarea
              placeholder="What's on your mind?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="flex-grow h-10 p-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-1 focus:ring-green placeholder:text-gray-500 text-sm"
            />

            {/* Attach Image */}
            <label className="cursor-pointer transition-colors duration-300 p-1 rounded-md">
              <input
                type="file"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
                  const maxSize = 5 * 1024 * 1024;

                  if (!allowedTypes.includes(file.type)) {
                    toast.error(
                      "Invalid file type. Please upload JPEG, PNG, or GIF."
                    );
                    return;
                  }
                  if (file.size > maxSize) {
                    toast.error("File is too large. Maximum size is 5MB.");
                    return;
                  }
                  setPostImage(file);
                }}
              />
              <div className="rounded-md text-gray-600 hover:text-green transition-colors">
                <RiImageAddLine className="w-6 h-6" />
              </div>
            </label>

            {/* Post Button */}
            <button
              onClick={sendPost}
              className="bg-green hover:bg-green2 text-white p-2 rounded-sm flex items-center justify-center space-x-1 text-sm"
            >
              <RiSendPlaneFill className="w-4 h-4" />
              <span>Post</span>
            </button>
          </div>

          {/* Image Preview */}
          {postImage && (
            <div className="relative mt-2">
              <img
                src={URL.createObjectURL(postImage)}
                alt="Preview"
                className="w-full h-24 object-cover rounded-md shadow-md"
              />
              <button
                onClick={() => setPostImage(null)}
                className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full transition-colors duration-300"
              >
                <RiCloseLine className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="mb-2 text-sm text-gray-700">
            Please log in to create a post
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-green text-white px-4 py-2 rounded-sm hover:bg-green2 text-sm transition-colors duration-300"
          >
            Log In
          </button>
        </div>
      )}
    </div>
  );
};

export default CommunitySidebar;
