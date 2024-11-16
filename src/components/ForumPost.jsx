// import React, { useState, useEffect } from "react";
// import axiosInstance from "../api/axios";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import { useAuth } from "../hooks/useAuth";
// import ForumComment from "./ForumComment";

// const getRelativeTime = (timestamp) => {
//   const now = new Date();
//   const diffInSeconds = Math.floor((now - new Date(timestamp)) / 1000);

//   if (diffInSeconds < 60) return `${diffInSeconds} sec ago`;
//   const diffInMinutes = Math.floor(diffInSeconds / 60);
//   if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
//   const diffInHours = Math.floor(diffInMinutes / 60);
//   if (diffInHours < 24) return `${diffInHours} hours ago`;
//   const diffInDays = Math.floor(diffInHours / 24);
//   return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
// };

// const hasMoreThan115Words = (content) => {
//   const wordCount = content.trim().split(/\s+/).length;
//   return wordCount > 115;
// };

// const ForumPost = ({ post, isLastPost, setPostsState }) => {
//   const axiosPrivate = useAxiosPrivate();
//   const { auth } = useAuth();
//   const [commentInputVisibility, setCommentInputVisibility] = useState(false);
//   const [commentListVisibility, setCommentListVisibility] = useState(false);
//   const [postVisibility, setPostVisibility] = useState(false);
//   const [commentText, setCommentText] = useState("");
//   const [postComments, setPostComments] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleCommentInputClick = async () => {
//     // Toggle comment list visibility
//     setCommentListVisibility(!commentListVisibility);
//     if (!commentListVisibility) {
//       await fetchAndSetComments(); // Fetch and display comments
//     }

//     // Set comment input visibility for logged-in users only
//     if (auth.user) {
//       setCommentInputVisibility(!commentInputVisibility);
//     }
//   };

//   const handleCommentListClick = async () => {
//     setCommentListVisibility(!commentListVisibility);
//     if (!commentListVisibility) {
//       await fetchAndSetComments();
//     }
//   };

//   const handleReadMoreClick = () => {
//     setPostVisibility(!postVisibility);
//   };

//   const fetchAndSetComments = async () => {
//     try {
//       const responseFetchComments = await fetchComments(post.id);
//       setPostComments(responseFetchComments || []);
//       updatePostCommentCount(responseFetchComments.length);
//     } catch (error) {
//       toast.error("Failed to fetch comments");
//     }
//   };

//   async function fetchComments(postId) {
//     try {
//       const response = await axiosInstance.get(`posts/${postId}/comments/`);
//       return response.data;
//     } catch (error) {
//       console.error("Error fetching comments:", error);
//       return null;
//     }
//   }

//   const handleCommentChange = (text) => {
//     setCommentText(text);
//   };

//   async function addComment(postId) {
//     try {
//       const response = await axiosPrivate.post("/api/forum/comments/", {
//         post_id: postId,
//         post: postId,
//         content: commentText,
//       });
//       return response;
//     } catch (error) {
//       throw error;
//     }
//   }

//   const updatePostCommentCount = (count) => {
//     setPostsState((prevPosts) =>
//       prevPosts.map((p) =>
//         p.id === post.id
//           ? {
//               ...p,
//               stats: {
//                 ...p.stats,
//                 comments: count,
//               },
//             }
//           : p
//       )
//     );
//   };

//   const handleAddComment = async () => {
//     if (!commentText.trim()) {
//       toast.error("Please enter a comment");
//       return;
//     }

//     if (!auth.user) {
//       toast.error("Please login to add a comment");
//       return;
//     }

//     const toastId = toast.loading("Adding comment...");
//     setIsLoading(true);

//     try {
//       const response = await addComment(post.id);

//       if (response && response.data) {
//         await fetchAndSetComments();
//         setCommentText("");
//         setCommentListVisibility(true);

//         toast.update(toastId, {
//           render: "Comment added successfully",
//           type: "success",
//           isLoading: false,
//           autoClose: 2000,
//         });
//       } else {
//         throw new Error("Failed to add comment");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.update(toastId, {
//         render: "Failed to add comment",
//         type: "error",
//         isLoading: false,
//         autoClose: 2000,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (commentListVisibility) {
//       fetchAndSetComments();
//     }
//   }, [commentListVisibility]);

//   return (
//     <div
//       className={`bg-zinc-800/30 rounded-md shadow-md p-5 ${
//         !isLastPost ? "mb-5" : ""
//       }`}
//     >
//       <div className="flex items-center mb-6">
//         <img
//           src={post.user.profileImage}
//           alt="Profile"
//           className="w-8 h-8 rounded-full mr-4 object-cover"
//         />
//         <div>
//           <h2 className="font-medium text-white/95 mb-[2px]">
//             {post.user.name}
//           </h2>
//           <p className="text-[13px] text-white/40 flex items-center space-x-1">
//             <i className="ri-earth-fill text-sm mt-[2px]"></i>
//             <span>{post.user.visibility}</span>
//             {/* <span>•</span> */}
//             <span>{post.user.timeAgo}</span>
//           </p>
//         </div>
//       </div>

//       {/* <h1 className="text-white/95 mb-4 font-medium text-2xl">{post.title}</h1> */}
//       <h1 className="text-white/95 mb-4 font-medium text-xl md:text-2xl">
//         {post.title}
//       </h1>

//       <p
//         className={`text-white/60 text-[14px] md:text-[16px] font-light transition-all px-1 ${
//           postVisibility ? "" : "line-clamp-4"
//         }`}
//       >
//         {post.content}
//       </p>

//       {hasMoreThan115Words(post.content) && (
//         <button
//           onClick={handleReadMoreClick}
//           className="text-lime1 hover:underline mb-2 px-1 text-sm"
//         >
//           {postVisibility ? "read less" : "read more"}
//         </button>
//       )}

//       {post.image && (
//         <img
//           src={post.image}
//           alt="Post"
//           className="w-full rounded-lg mb-4 object-cover"
//           style={{ height: "300px" }}
//         />
//       )}

//       <div className="flex justify-end text-[11px] md:text-sm text-white/30 mb-4 hover:underline cursor-pointer">
//         <span onClick={handleCommentListClick}>
//           {post.stats.comments} Comments
//         </span>
//       </div>

//       <hr className="my-4 border-white/10" />

//       <div className="flex gap-2">
//         <button
//           className="flex items-center text-white/40 font-normal hover:text-lime1 px-4 py-2 rounded"
//           onClick={handleCommentInputClick}
//         >
//           <i className="ri-chat-3-line mr-2"></i> Comment
//         </button>
//       </div>

//       <div className={`mt-4 ${commentListVisibility ? "" : "hidden"}`}>
//         {/* Show login message if user is not logged in */}
//         {!auth.user && (
//           <p className="text-red-500 mt-4 mb-4  border border-red-600 inline-block p-2 rounded-sm">
//             Please log in to comment
//           </p>
//         )}

//         {/* Show comment input for logged-in users */}
//         {auth.user && commentInputVisibility && (
//           <div className="mt-4 mb-4">
//             <textarea
//               rows="2"
//               placeholder="Write a comment..."
//               className="w-full p-2 rounded-sm bg-black1 text-white/80 focus:outline-none placeholder:text-white/40"
//               value={commentText}
//               onChange={(e) => handleCommentChange(e.target.value)}
//             />
//             <button
//               onClick={handleAddComment}
//               className="bg-lime1 hover:bg-lime2 text-black1 font-semibold py-1 px-3 mt-2"
//               disabled={isLoading}
//             >
//               {isLoading ? "Adding..." : "Add Comment"}
//             </button>
//           </div>
//         )}

//         {/* Render comments list */}
//         {postComments.map((comment) => (
//           <ForumComment
//             key={comment.id}
//             comment={comment}
//             postId={post.id}
//             setPostComments={setPostComments}
//             setPostsState={setPostsState}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ForumPost;

// logout on comment-----------------------------------------------------------------

// import React, { useState, useEffect } from "react";
// import axiosInstance from "../api/axios";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import { useAuth } from "../hooks/useAuth";
// import ForumComment from "./ForumComment";

// const getRelativeTime = (timestamp) => {
//   const now = new Date();
//   const diffInSeconds = Math.floor((now - new Date(timestamp)) / 1000);

//   if (diffInSeconds < 60) return `${diffInSeconds} sec ago`;
//   const diffInMinutes = Math.floor(diffInSeconds / 60);
//   if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
//   const diffInHours = Math.floor(diffInMinutes / 60);
//   if (diffInHours < 24) return `${diffInHours} hours ago`;
//   const diffInDays = Math.floor(diffInHours / 24);
//   return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
// };

// const hasMoreThan115Words = (content) => {
//   const wordCount = content.trim().split(/\s+/).length;
//   return wordCount > 115;
// };

// const ForumPost = ({ post, isLastPost, setPostsState }) => {
//   const axiosPrivate = useAxiosPrivate();
//   const { auth, setAuth } = useAuth();
//   const [commentInputVisibility, setCommentInputVisibility] = useState(false);
//   const [commentListVisibility, setCommentListVisibility] = useState(false);
//   const [postVisibility, setPostVisibility] = useState(false);
//   const [commentText, setCommentText] = useState("");
//   const [postComments, setPostComments] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleLogout = () => {
//     setAuth({});
//     localStorage.removeItem("auth");
//     toast.info("Your session has expired. Please login again.");
//     // Optionally, redirect to login page
//     // window.location.href = '/login';
//   };

//   const handleApiError = (error) => {
//     if (error.response && error.response.status === 401) {
//       handleLogout();
//     } else {
//       console.error(error);
//       toast.error("An error occurred. Please try again.");
//     }
//   };

//   const handleCommentInputClick = () => {
//     setCommentInputVisibility(!commentInputVisibility);
//     if (!commentListVisibility) {
//       setCommentListVisibility(true);
//       fetchAndSetComments();
//     }
//   };

//   const handleCommentListClick = () => {
//     setCommentListVisibility(!commentListVisibility);
//     if (!commentListVisibility) {
//       fetchAndSetComments();
//     }
//   };

//   const handleReadMoreClick = () => {
//     setPostVisibility(!postVisibility);
//   };

//   const fetchAndSetComments = async () => {
//     try {
//       const responseFetchComments = await fetchComments(post.id);
//       setPostComments(responseFetchComments || []);
//       updatePostCommentCount(responseFetchComments.length);
//     } catch (error) {
//       handleApiError(error);
//     }
//   };

//   async function fetchComments(postId) {
//     try {
//       const response = await axiosInstance.get(`posts/${postId}/comments/`);
//       return response.data;
//     } catch (error) {
//       handleApiError(error);
//       return null;
//     }
//   }

//   const handleCommentChange = (e) => {
//     setCommentText(e.target.value);
//   };

//   async function addComment(postId) {
//     try {
//       const response = await axiosPrivate.post("/api/forum/comments/", {
//         post_id: postId,
//         post: postId,
//         content: commentText,
//       });
//       return response;
//     } catch (error) {
//       handleApiError(error);
//       throw error;
//     }
//   }

//   const updatePostCommentCount = (count) => {
//     setPostsState((prevPosts) =>
//       prevPosts.map((p) =>
//         p.id === post.id
//           ? {
//               ...p,
//               stats: {
//                 ...p.stats,
//                 comments: count,
//               },
//             }
//           : p
//       )
//     );
//   };

//   const handleAddComment = async () => {
//     if (!commentText.trim()) {
//       toast.error("Please enter a comment");
//       return;
//     }

//     if (!auth.user) {
//       toast.error("Please login to add a comment");
//       return;
//     }

//     const toastId = toast.loading("Adding comment...");
//     setIsLoading(true);

//     try {
//       const response = await addComment(post.id);

//       if (response && response.data) {
//         await fetchAndSetComments();
//         setCommentText("");
//         setCommentListVisibility(true);

//         toast.update(toastId, {
//           render: "Comment added successfully",
//           type: "success",
//           isLoading: false,
//           autoClose: 2000,
//         });
//       } else {
//         throw new Error("Failed to add comment");
//       }
//     } catch (error) {
//       handleApiError(error);
//       toast.update(toastId, {
//         render: "Failed to add comment",
//         type: "error",
//         isLoading: false,
//         autoClose: 2000,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (commentListVisibility) {
//       fetchAndSetComments();
//     }
//   }, [commentListVisibility]);

//   return (
//     <div
//       className={`bg-zinc-800/30 rounded-md shadow-md p-4 ${
//         !isLastPost ? "mb-4" : ""
//       }`}
//     >
//       <div className="flex items-center mb-6">
//         <img
//           src={post.user.profileImage}
//           alt="Profile"
//           className="w-10 h-10 rounded-full mr-4 object-cover"
//         />
//         <div>
//           <h2 className="font-medium text-white/95 mb-[2px]">
//             {post.user.name}
//           </h2>
//           <p className="text-[13px] text-white/40 flex items-center space-x-1">
//             <i className="ri-earth-fill"></i>
//             <span>{post.user.visibility}</span>
//             <span>•</span>
//             <span>{post.user.timeAgo}</span>
//           </p>
//         </div>
//       </div>

//       <h1 className="text-white/95 mb-4 font-medium text-xl md:text-2xl">{post.title}</h1>

//       {/* <p
//         className={`text-white/60 transition-all mb-2 px-1 ${
//           postVisibility ? "" : "line-clamp-4"
//         }`}
//       >
//         {post.content}
//       </p>

//       {hasMoreThan115Words(post.content) && (
//         <button
//           onClick={handleReadMoreClick}
//           className="text-white/60 mb-2 px-5 text-sm w-full text-center"
//         >
//           {postVisibility ? "Hide" : "Read More"}
//         </button>
//       )} */}
//       <p
//         className={`text-white/60 text-[14px] md:text-[16px] font-light transition-all px-1 ${
//           postVisibility ? "" : "line-clamp-4"
//         }`}
//       >
//         {post.content}
//       </p>

//       {hasMoreThan115Words(post.content) && (
//         <button
//           onClick={handleReadMoreClick}
//           className="text-lime1 hover:underline mb-2 px-1 text-sm"
//         >
//           {postVisibility ? "read less" : "read more"}
//         </button>
//       )}

//       {post.image && (
//         <img
//           src={post.image}
//           alt="Post"
//           className="w-full rounded-lg mb-4 object-cover"
//           style={{ height: "300px" }}
//         />
//       )}

//       <div className="flex justify-end text-[12px] md:text-sm text-white/40 mb-4 hover:underline cursor-pointer">
//         <span onClick={handleCommentListClick}>
//           {post.stats.comments} Comments
//         </span>
//       </div>

//       <hr className="my-4 border-white/10" />

//       <div className="flex gap-2">
//         <button
//           className="flex items-center text-white/40 font-normal hover:text-lime1 px-4 py-2 rounded"
//           onClick={handleCommentInputClick}
//         >
//           <i className="ri-chat-3-line mr-2"></i> Comment
//         </button>
//       </div>

//       <div className={`mt-4 ${commentListVisibility ? "" : "hidden"}`}>
//         {/* Show login message if user is not logged in */}
//         {!auth.user && (
//           <p className="text-red-500 mt-4 mb-4 border border-red-600 inline-block p-2 rounded-sm">
//             Please log in to comment
//           </p>
//         )}

//         {/* Show comment input for logged-in users */}
//         {auth.user && commentInputVisibility && (
//           <div className="mt-4 mb-4">
//             <textarea
//               rows="2"
//               placeholder="Write a comment..."
//               className="w-full p-2 rounded-sm bg-black1 text-white/80 focus:outline-none placeholder:text-white/40"
//               value={commentText}
//               onChange={handleCommentChange}
//             />
//             <button
//               onClick={handleAddComment}
//               className="bg-lime1 hover:bg-lime2 text-black1 font-semibold py-1 px-3 mt-2"
//               disabled={isLoading}
//             >
//               {isLoading ? "Adding..." : "Add Comment"}
//             </button>
//           </div>
//         )}

//         {/* Render comments list */}
//         {postComments.map((comment) => (
//           <ForumComment
//             key={comment.id}
//             comment={comment}
//             postId={post.id}
//             setPostComments={setPostComments}
//             setPostsState={setPostsState}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ForumPost;

//updated code for comment beahaviour -user not login

import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useAuth } from "../hooks/useAuth";
import ForumComment from "./ForumComment";
import Button from "./Button";

const getRelativeTime = (timestamp) => {
  const now = new Date();
  const diffInSeconds = Math.floor((now - new Date(timestamp)) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds} sec ago`;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
};

const hasMoreThan115Words = (content) => {
  const wordCount = content.trim().split(/\s+/).length;
  return wordCount > 115;
};

const ForumPost = ({ post, isLastPost, setPostsState }) => {
  const axiosPrivate = useAxiosPrivate();
  const { auth } = useAuth();
  const [commentInputVisibility, setCommentInputVisibility] = useState(false);
  const [commentListVisibility, setCommentListVisibility] = useState(false);
  const [showLoginMessage, setShowLoginMessage] = useState(false);
  const [postVisibility, setPostVisibility] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [postComments, setPostComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleCommentInputClick = async () => {
    if (auth.user) {
      setCommentInputVisibility(!commentInputVisibility);
      setShowLoginMessage(false);
    } else {
      setShowLoginMessage(true);
    }
    setCommentListVisibility(true);
    if (!commentListVisibility) {
      await fetchAndSetComments();
    }
  };

  const handleCommentListClick = async () => {
    setCommentListVisibility(!commentListVisibility);
    setShowLoginMessage(false);
    if (!commentListVisibility) {
      await fetchAndSetComments();
    }
  };

  const handleReadMoreClick = () => {
    setPostVisibility(!postVisibility);
  };

  const fetchAndSetComments = async () => {
    try {
      const responseFetchComments = await fetchComments(post.id);
      setPostComments(responseFetchComments || []);
      updatePostCommentCount(responseFetchComments.length);
    } catch (error) {
      toast.error("Failed to fetch comments");
    }
  };

  async function fetchComments(postId) {
    try {
      const response = await axiosInstance.get(`posts/${postId}/comments/`);
      return response.data;
    } catch (error) {
      console.error("Error fetching comments:", error);
      return null;
    }
  }

  const handleCommentChange = (text) => {
    setCommentText(text);
  };

  async function addComment(postId) {
    try {
      const response = await axiosPrivate.post("/api/forum/comments/", {
        post_id: postId,
        post: postId,
        content: commentText,
      });
      return response;
    } catch (error) {
      throw error;
    }
  }

  const updatePostCommentCount = (count) => {
    setPostsState((prevPosts) =>
      prevPosts.map((p) =>
        p.id === post.id
          ? {
              ...p,
              stats: {
                ...p.stats,
                comments: count,
              },
            }
          : p
      )
    );
  };

  const handleAddComment = async () => {
    if (!commentText.trim()) {
      toast.error("Please enter a comment");
      return;
    }

    if (!auth.user) {
      toast.error("Please login to add a comment");
      return;
    }

    const toastId = toast.loading("Adding comment...");
    setIsLoading(true);

    try {
      const response = await addComment(post.id);

      if (response && response.data) {
        await fetchAndSetComments();
        setCommentText("");
        setCommentListVisibility(true);

        toast.update(toastId, {
          render: "Comment added successfully",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });
      } else {
        throw new Error("Failed to add comment");
      }
    } catch (error) {
      console.error(error);
      toast.update(toastId, {
        render: "Failed to add comment",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (commentListVisibility) {
      fetchAndSetComments();
    }
  }, [commentListVisibility]);

  return (
    <div
      className={`bg-green/10 rounded-md border border-date/10 p-5 ${
        !isLastPost ? "mb-5" : ""
      }`}
    >
      <div className="flex items-center mb-6">
        <img
          src={post.user.profileImage}
          alt="Profile"
          className="w-8 h-8 rounded-full mr-4 object-cover"
        />
        <div>
          <h2 className="font-medium text-black1/90 mb-[2px]">
            {post.user.name}
          </h2>
          <p className="text-[13px] text-lightgray flex items-center space-x-1">
            <i className="ri-earth-fill text-sm mt-[2px]"></i>
            <span>{post.user.visibility}</span>
            <span>{post.user.timeAgo}</span>
          </p>
        </div>
      </div>

      {/* <h1 className="text-white/95 mb-4 font-medium text-xl md:text-2xl">
        {post.title}
      </h1>

      <p
        className={`text-white/60 text-[14px] md:text-[16px] font-light transition-all px-1 ${
          postVisibility ? "" : "line-clamp-4"
        }`}
      >
        {post.content}
      </p> */}

      <h1 className="text-black1/90 mb-4 font-medium text-xl md:text-2xl">
        {post.title}
      </h1>

      <p
        className={`text-lightgray text-[14px] md:text-[16px]  transition-all px-1 ${
          postVisibility ? "" : "line-clamp-4"
        }`}
        dangerouslySetInnerHTML={{
          __html: post.content.replace(/\n/g, "<br />"),
        }}
      />

      {hasMoreThan115Words(post.content) && (
        <button
          onClick={handleReadMoreClick}
          className="text-green hover:underline mb-2 px-1 text-sm"
        >
          {postVisibility ? "read less" : "read more"}
        </button>
      )}

      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="w-full rounded-lg mb-4 object-cover"
          style={{ height: "300px" }}
        />
      )}

      <div className="flex justify-end text-[11px] md:text-sm text-lightgray mb-4 hover:underline cursor-pointer">
        <span onClick={handleCommentListClick}>
          {post.stats.comments} Comments
        </span>
      </div>

      <hr className="my-4 border border-date/10" />

      <div className="flex gap-2">
        <button
          className="flex items-center text-lightgray font-normal hover:text-green2 px-4 py-2 rounded"
          onClick={handleCommentInputClick}
        >
          <i className="ri-chat-3-line mr-2"></i> Comment
        </button>
      </div>

      <div className={`mt-4 ${commentListVisibility ? "" : "hidden"}`}>
        {showLoginMessage && !auth.user && (
          <p className="text-red-600 mt-4 mb-4 border border-red-600 inline-block p-2 rounded-sm">
            Please log in to comment
          </p>
        )}

        {auth.user && commentInputVisibility && (
          <div className="mt-4 mb-4">
            <textarea
              rows="2"
              placeholder="Write a comment..."
              className="w-full p-2 rounded-sm bg-green/5 text-lightgray focus:outline-none placeholder:text-lightgray"
              value={commentText}
              onChange={(e) => handleCommentChange(e.target.value)}
            />
            <button
              onClick={handleAddComment}
              className="bg-green hover:bg-green2 text-black1 font-normal rounded-md py-1 px-3 mt-2"
              disabled={isLoading}
            >
              {isLoading ? "Adding..." : "Add Comment"}
            </button>
            {/* <Button
              text={isLoading ? "Adding..." : "Add Comment"}
              onClick={handleAddComment}
              disabled={isLoading}
              className="bg-lime1 hover:bg-lime2 text-black1 font-semibold py-1 px-3 mt-2"
            /> */}
          </div>
        )}

        {postComments.map((comment) => (
          <ForumComment
            key={comment.id}
            comment={comment}
            postId={post.id}
            setPostComments={setPostComments}
            setPostsState={setPostsState}
          />
        ))}
      </div>
    </div>
  );
};

export default ForumPost;
