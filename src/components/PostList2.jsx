// import React, { useState, useEffect, useRef } from "react";

// import {
//   RiUserLine,
//   RiDeleteBin6Fill,
//   RiThumbUpFill,
//   RiSendPlaneLine,
// } from "react-icons/ri";
// import { BiSolidCommentDetail } from "react-icons/bi";
// import { formatDistanceToNow } from "date-fns";
// import { toast } from "react-toastify";
// import axiosInstance from "../api/axios";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";

// const getRandomColor = () => {
//   return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
// };
// function highlightMentions(text) {
//   const mentionRegex = /(@\w+)/g; // Match any word starting with '@'

//   return text.split(mentionRegex).map((part, index) => {
//     if (part.match(mentionRegex)) {
//       const randomColor = getRandomColor();
//       return (
//         <span key={index} style={{ color: randomColor }}>
//           {part}
//         </span>
//       );
//     }
//     return part; // Return the non-mention part as plain text
//   });
// }
// const PostList = ({
//   posts,
//   auth,
//   deletePost,
//   likePost,
//   openModal,
//   setPosts,
// }) => {
//   const usernameColors = useRef({});
//   const axiosPrivate = useAxiosPrivate();
//   const [expandedPostComments, setExpandedPostComments] = useState({});
//   const [postComments, setPostComments] = useState({});
//   const [commentInputs, setCommentInputs] = useState({});
//   const [isExpanded, setIsExpanded] = useState(false);

//   // Function to format post content
//   const formatPostContent = (content, limit = 100) => {
//     // Replace newlines with <br /> for rendering
//     const formattedContent = content.replace(/\n|\r/g, "<br />");
//     // Limit the content to 200 words if not expanded
//     if (!isExpanded) {
//       const words = formattedContent.split(" ");
//       return words.length > limit
//         ? words.slice(0, limit).join(" ") + "..."
//         : formattedContent;
//     }
//     return formattedContent;
//   };

//   const formatTimeAgo = (createdAt) => {
//     try {
//       return formatDistanceToNow(new Date(createdAt), { addSuffix: true });
//     } catch (error) {
//       console.error("Error formatting time:", error);
//       return createdAt;
//     }
//   };

//   // Fetch comments for a specific post
//   const fetchComments = async (postId) => {
//     try {
//       const response = await axiosInstance.get(`posts/${postId}/comments/`);
//       setPostComments((prev) => ({
//         ...prev,
//         [postId]: response.data,
//       }));
//       return response.data;
//     } catch (error) {
//       console.error("Error fetching comments:", error);
//       toast.error("Failed to fetch comments");
//       return [];
//     }
//   };

//   // Toggle comments visibility
//   const toggleComments = async (postId) => {
//     if (!expandedPostComments[postId]) {
//       await fetchComments(postId);
//     }

//     setExpandedPostComments((prev) => ({
//       ...prev,
//       [postId]: !prev[postId],
//     }));
//   };

//   // Add a comment
//   const addComment = async (postId) => {
//     const commentText = commentInputs[postId];

//     if (!commentText || !commentText.trim()) {
//       toast.error("Comment cannot be empty");
//       return;
//     }

//     if (!auth.user) {
//       toast.error("Please log in to comment");
//       return;
//     }

//     try {
//       const response = await axiosPrivate.post("/api/forum/comments/", {
//         post_id: postId,
//         post: postId,
//         content: commentText,
//       });

//       // Refresh comments
//       await fetchComments(postId);

//       // Clear comment input
//       setCommentInputs((prev) => ({
//         ...prev,
//         [postId]: "",
//       }));

//       // Update posts to increment comment count
//       setPosts((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId
//             ? { ...post, comment_count: (post.comment_count || 0) + 1 }
//             : post
//         )
//       );

//       //   toast.success("Comment added successfully");
//     } catch (error) {
//       console.error("Error adding comment:", error);
//       toast.error("Failed to add comment");
//     }
//   };

//   // Delete a comment
//   const deleteComment = async (postId, commentId) => {
//     try {
//       await axiosPrivate.delete(`/api/forum/comments/${commentId}/`);

//       // Refresh comments
//       await fetchComments(postId);

//       // Update posts to decrement comment count
//       setPosts((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId
//             ? {
//                 ...post,
//                 comment_count: Math.max((post.comment_count || 0) - 1, 0),
//               }
//             : post
//         )
//       );

//       //   toast.success("Comment deleted successfully");
//     } catch (error) {
//       console.error("Error deleting comment:", error);
//       toast.error("Failed to delete comment");
//     }
//   };

//   // Sort posts by `created_at` in descending order (newest first)
//   const sortedPosts = [...posts].sort(
//     (a, b) => new Date(b.created_at) - new Date(a.created_at)
//   );

//   return (
//     <div className="space-y-4">
//       {sortedPosts.length > 0 ? (
//         sortedPosts.map((post) => {
//           console.log(post);
//           if (!usernameColors.current[post.author_name]) {
//             usernameColors.current[post.author_name] = getRandomColor();
//           }
//           const usernameColor = usernameColors.current[post.author_name];

//           return (
//             <div key={post.id} className="bg-white p-4 rounded-lg relative">
//               {/* Post Header: Username and Title with Delete Button */}
//               <div className="flex justify-between items-center mb-2">
//                 <h3 className="font-semibold text-gray-800 text-base">
//                   <span style={{ color: usernameColor }}>
//                     @{post.author_name || "Anonymous"}
//                   </span>{" "}
//                   — {post.post_title}
//                 </h3>

//                 {/* Delete Post Button - Now inline with username */}
//                 {auth.user?.name === post.author_name && (
//                   <button
//                     onClick={() => deletePost(post.id)}
//                     className="text-red-500 hover:text-red-700"
//                   >
//                     <RiDeleteBin6Fill size={16} />
//                   </button>
//                 )}
//               </div>

//               {/* Post Content */}
//               <p
//                 className="text-sm text-gray-700 mb-3"
//                 dangerouslySetInnerHTML={{
//                   __html: formatPostContent(post.post_content),
//                 }}
//               ></p>

//               {/* Post Image */}
//               {post.post_image && (
//                 <img
//                   src={post.post_image}
//                   alt="Post"
//                   className="w-40 h-40 object-cover rounded-lg mb-3 cursor-pointer"
//                   onClick={() => openModal(post.post_image)}
//                 />
//               )}

//               {/* Post Actions */}
//               <div className="flex justify-between items-center mt-5 text-gray-600">
//                 {/* Like and Comment Buttons */}
//                 <div className="flex items-center space-x-3">
//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         alert("Please login to like this post.");
//                         return;
//                       }
//                       likePost(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green2"
//                   >
//                     <RiThumbUpFill className="mr-1 text-sm" />
//                     {post.likes_count} Likes
//                   </button>

//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         alert("Please login to comment on this post.");
//                         return;
//                       }
//                       toggleComments(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green2"
//                   >
//                     <BiSolidCommentDetail className="mr-1 text-sm" />
//                     {post.comment_count} Comments
//                   </button>
//                 </div>

//                 {/* Time Display - Now inline with Like and Comments */}
//                 <div className="text-xs text-gray-500">
//                   {formatTimeAgo(post.created_at)}
//                 </div>
//               </div>

//               {/* Comments Section */}
//               {expandedPostComments[post.id] && (
//                 <div className="mt-4 border-t pt-3">
//                   {/* Comment Input */}
//                   <div className="flex mb-3">
//                     <input
//                       type="text"
//                       placeholder="Write a comment..."
//                       value={commentInputs[post.id] || ""}
//                       onChange={(e) =>
//                         setCommentInputs((prev) => ({
//                           ...prev,
//                           [post.id]: e.target.value,
//                         }))
//                       }
//                       className="flex-grow p-2 border rounded focus:outline-none mr-2"
//                     />
//                     <button
//                       onClick={() => addComment(post.id)}
//                       className="bg-green text-white p-2 rounded"
//                     >
//                       <RiSendPlaneLine />
//                     </button>
//                   </div>

//                   {/* Comments List */}
//                   {postComments[post.id]?.map((comment) => (
//                     <div
//                       key={comment.id}
//                       className="bg-gray-100 p-2 rounded mb-2 flex justify-between items-center"
//                     >
//                       <div>
//                         <p className="text-xs text-gray-500">
//                           {comment.created_by_name} •{" "}
//                           {formatTimeAgo(comment.created_at)}
//                         </p>
//                         <p className="text-sm">{comment.content}</p>
//                       </div>
//                       {auth.user?.name === comment.created_by_name && (
//                         <button
//                           onClick={() => deleteComment(post.id, comment.id)}
//                           className="text-red-500 hover:text-red-700"
//                         >
//                           <RiDeleteBin6Fill size={16} />
//                         </button>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           );
//         })
//       ) : (
//         <div className="text-center text-sm text-gray-500 bg-white p-4 rounded-lg shadow-md">
//           No posts yet. Be the first to start a conversation!
//         </div>
//       )}
//     </div>
//   );
// };

// export default PostList;

// import React, { useState, useEffect, useRef } from "react";

// import {
//   RiUserLine,
//   RiDeleteBin6Fill,
//   RiThumbUpFill,
//   RiSendPlaneLine,
// } from "react-icons/ri";
// import { BiSolidCommentDetail } from "react-icons/bi";
// import { formatDistanceToNow } from "date-fns";
// import { toast } from "react-toastify";
// import axiosInstance from "../api/axios";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";

// const getRandomColor = () => {
//   return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
// };

// function detectAndRenderContent(text) {
//   const urlRegex = /(https?:\/\/[^\s]+)/g;
//   const mentionRegex = /(@\w+)/g;
//   const hashtagRegex = /(#\w+)/g;
//   const dollarWordRegex = /(\$\w+)/g;

//   // Function to check and render URLs
//   const renderUrls = (part) => {
//     const urlMatches = part.match(urlRegex);
//     if (urlMatches) {
//       return urlMatches.map((url, index) => (
//         <a
//           key={index}
//           href={url}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-blue-600 hover:underline break-all"
//         >
//           {url}
//         </a>
//       ));
//     }
//     return part;
//   };

//   // Split the text by newlines first to preserve line breaks
//   const lines = text.split(/\r?\n/);

//   return lines.map((line, lineIndex) => {
//     const parts = line.split(/(\s+)/);

//     const renderedParts = parts.map((part, index) => {
//       // Check for URLs first (improved URL detection)
//       const urlResult = renderUrls(part);
//       if (urlResult !== part) return urlResult;

//       // Check for mentions
//       if (mentionRegex.test(part)) {
//         const randomColor = getRandomColor();
//         return (
//           <span
//             key={`${lineIndex}-${index}`}
//             style={{ color: randomColor, fontWeight: "bold" }}
//           >
//             {part}
//           </span>
//         );
//       }

//       // Check for hashtags
//       if (hashtagRegex.test(part)) {
//         return (
//           <span
//             key={`${lineIndex}-${index}`}
//             className="text-green-600 font-semibold"
//           >
//             {part}
//           </span>
//         );
//       }

//       // Check for $ words
//       if (dollarWordRegex.test(part)) {
//         return (
//           <span
//             key={`${lineIndex}-${index}`}
//             className="text-purple-600 font-bold"
//           >
//             {part}
//           </span>
//         );
//       }

//       // Return plain text for other parts
//       return part;
//     });

//     // Wrap each line in a div to preserve linebreaks
//     return (
//       <div key={lineIndex} className="break-words">
//         {renderedParts}
//       </div>
//     );
//   });
// }

// const PostList = ({
//   posts,
//   auth,
//   deletePost,
//   likePost,
//   openModal,
//   setPosts,
// }) => {
//   const usernameColors = useRef({});
//   const axiosPrivate = useAxiosPrivate();
//   const [expandedPostComments, setExpandedPostComments] = useState({});
//   const [postComments, setPostComments] = useState({});
//   const [commentInputs, setCommentInputs] = useState({});
//   const [isExpanded, setIsExpanded] = useState(false);

//   // Function to format post content
//   // Updated formatPostContent to use detectAndRenderContent
//   const formatPostContent = (content, limit = 100) => {
//     // Split content into words
//     const words = content.split(" ");

//     // Limit the content to 200 words if not expanded
//     if (!isExpanded) {
//       const limitedContent =
//         words.length > limit
//           ? words.slice(0, limit).join(" ") + "..."
//           : content;

//       return <div>{detectAndRenderContent(limitedContent)}</div>;
//     }

//     return <div>{detectAndRenderContent(content)}</div>;
//   };

//   const formatTimeAgo = (createdAt) => {
//     try {
//       return formatDistanceToNow(new Date(createdAt), { addSuffix: true });
//     } catch (error) {
//       console.error("Error formatting time:", error);
//       return createdAt;
//     }
//   };

//   // Fetch comments for a specific post
//   const fetchComments = async (postId) => {
//     try {
//       const response = await axiosInstance.get(`posts/${postId}/comments/`);
//       setPostComments((prev) => ({
//         ...prev,
//         [postId]: response.data,
//       }));
//       return response.data;
//     } catch (error) {
//       console.error("Error fetching comments:", error);
//       toast.error("Failed to fetch comments");
//       return [];
//     }
//   };

//   // Toggle comments visibility
//   const toggleComments = async (postId) => {
//     if (!expandedPostComments[postId]) {
//       await fetchComments(postId);
//     }

//     setExpandedPostComments((prev) => ({
//       ...prev,
//       [postId]: !prev[postId],
//     }));
//   };

//   // Add a comment
//   const addComment = async (postId) => {
//     const commentText = commentInputs[postId];

//     if (!commentText || !commentText.trim()) {
//       toast.error("Comment cannot be empty");
//       return;
//     }

//     if (!auth.user) {
//       toast.error("Please log in to comment");
//       return;
//     }

//     try {
//       const response = await axiosPrivate.post("/api/forum/comments/", {
//         post_id: postId,
//         post: postId,
//         content: commentText,
//       });

//       // Refresh comments
//       await fetchComments(postId);

//       // Clear comment input
//       setCommentInputs((prev) => ({
//         ...prev,
//         [postId]: "",
//       }));

//       // Update posts to increment comment count
//       setPosts((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId
//             ? { ...post, comment_count: (post.comment_count || 0) + 1 }
//             : post
//         )
//       );

//       //   toast.success("Comment added successfully");
//     } catch (error) {
//       console.error("Error adding comment:", error);
//       toast.error("Failed to add comment");
//     }
//   };

//   // Delete a comment
//   const deleteComment = async (postId, commentId) => {
//     try {
//       await axiosPrivate.delete(`/api/forum/comments/${commentId}/`);

//       // Refresh comments
//       await fetchComments(postId);

//       // Update posts to decrement comment count
//       setPosts((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId
//             ? {
//                 ...post,
//                 comment_count: Math.max((post.comment_count || 0) - 1, 0),
//               }
//             : post
//         )
//       );

//       //   toast.success("Comment deleted successfully");
//     } catch (error) {
//       console.error("Error deleting comment:", error);
//       toast.error("Failed to delete comment");
//     }
//   };

//   // Sort posts by `created_at` in descending order (newest first)
//   const sortedPosts = [...posts].sort(
//     (a, b) => new Date(b.created_at) - new Date(a.created_at)
//   );

//   return (
//     <div className="space-y-4">
//       {sortedPosts.length > 0 ? (
//         sortedPosts.map((post) => {
//           console.log(post);
//           if (!usernameColors.current[post.author_name]) {
//             usernameColors.current[post.author_name] = getRandomColor();
//           }
//           const usernameColor = usernameColors.current[post.author_name];

//           return (
//             <div key={post.id} className="bg-white p-4 rounded-lg relative">
//               {/* Post Header: Username and Title with Delete Button */}
//               <div className="flex justify-between items-center mb-2">
//                 <h3 className="font-semibold text-gray-800 text-base">
//                   <span style={{ color: usernameColor }}>
//                     @{post.author_name || "Anonymous"}
//                   </span>{" "}
//                   — {post.post_title}
//                 </h3>

//                 {/* Delete Post Button - Now inline with username */}
//                 {auth.user?.name === post.author_name && (
//                   <button
//                     onClick={() => deletePost(post.id)}
//                     className="text-red-500 hover:text-red-700"
//                   >
//                     <RiDeleteBin6Fill size={16} />
//                   </button>
//                 )}
//               </div>

//               {/* Post Content */}
//               {/* <p
//                 className="text-sm text-gray-700 mb-3"
//                 dangerouslySetInnerHTML={{
//                   __html: formatPostContent(post.post_content),
//                 }}
//               ></p> */}
//               <p className="text-sm text-gray-700 mb-3">
//                 {formatPostContent(post.post_content)}
//               </p>

//               {/* Post Image */}
//               {post.post_image && (
//                 <img
//                   src={post.post_image}
//                   alt="Post"
//                   className="w-40 h-40 object-cover rounded-lg mb-3 cursor-pointer"
//                   onClick={() => openModal(post.post_image)}
//                 />
//               )}

//               {/* Post Actions */}
//               <div className="flex justify-between items-center mt-5 text-gray-600">
//                 {/* Like and Comment Buttons */}
//                 <div className="flex items-center space-x-3">
//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         alert("Please login to like this post.");
//                         return;
//                       }
//                       likePost(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green2"
//                   >
//                     <RiThumbUpFill className="mr-1 text-sm" />
//                     {post.likes_count} Likes
//                   </button>

//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         alert("Please login to comment on this post.");
//                         return;
//                       }
//                       toggleComments(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green2"
//                   >
//                     <BiSolidCommentDetail className="mr-1 text-sm" />
//                     {post.comment_count} Comments
//                   </button>
//                 </div>

//                 {/* Time Display - Now inline with Like and Comments */}
//                 <div className="text-xs text-gray-500">
//                   {formatTimeAgo(post.created_at)}
//                 </div>
//               </div>

//               {/* Comments Section */}
//               {expandedPostComments[post.id] && (
//                 <div className="mt-4 border-t pt-3">
//                   {/* Comment Input */}
//                   <div className="flex mb-3">
//                     <input
//                       type="text"
//                       placeholder="Write a comment..."
//                       value={commentInputs[post.id] || ""}
//                       onChange={(e) =>
//                         setCommentInputs((prev) => ({
//                           ...prev,
//                           [post.id]: e.target.value,
//                         }))
//                       }
//                       className="flex-grow p-2 border rounded focus:outline-none mr-2"
//                     />
//                     <button
//                       onClick={() => addComment(post.id)}
//                       className="bg-green text-white p-2 rounded"
//                     >
//                       <RiSendPlaneLine />
//                     </button>
//                   </div>

//                   {/* Comments List */}
//                   {postComments[post.id]?.map((comment) => (
//                     <div
//                       key={comment.id}
//                       className="bg-gray-100 p-2 rounded mb-2 flex justify-between items-center"
//                     >
//                       <div>
//                         <p className="text-xs text-gray-500">
//                           {comment.created_by_name} •{" "}
//                           {formatTimeAgo(comment.created_at)}
//                         </p>
//                         <p className="text-sm">{comment.content}</p>
//                       </div>
//                       {auth.user?.name === comment.created_by_name && (
//                         <button
//                           onClick={() => deleteComment(post.id, comment.id)}
//                           className="text-red-500 hover:text-red-700"
//                         >
//                           <RiDeleteBin6Fill size={16} />
//                         </button>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           );
//         })
//       ) : (
//         <div className="text-center text-sm text-gray-500 bg-white p-4 rounded-lg shadow-md">
//           No posts yet. Be the first to start a conversation!
//         </div>
//       )}
//     </div>
//   );
// };

// export default PostList;

import React, { useState, useRef } from "react";
import {
  RiUserLine,
  RiDeleteBin6Fill,
  RiThumbUpFill,
  RiSendPlaneLine,
} from "react-icons/ri";
import { BiSolidCommentDetail } from "react-icons/bi";
import { toast } from "react-toastify";
import PostUtils from "../components/CommunityPostUtils";
import GeneralHelpers from "../utils/general-helpers";
const PostList = ({
  posts,
  auth,
  deletePost,
  likePost,
  openModal,
  setPosts,
}) => {
  const usernameColors = useRef({});
  const [expandedPostComments, setExpandedPostComments] = useState({});
  const [postComments, setPostComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});
  const [isExpanded, setIsExpanded] = useState(false);

  const {
    formatPostContent,
    formatTimeAgo,
    fetchComments,
    toggleComments,
    addComment,
    deleteComment,
  } = PostUtils({
    auth,
    expandedPostComments,
    setExpandedPostComments,
    postComments,
    setPostComments,
    commentInputs,
    setCommentInputs,
    setPosts,
  });

  // Get random color for usernames
  const getRandomColor = () => {
    return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
  };

  // Sort posts by `created_at` in descending order (newest first)
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );

  return (
    <div className="space-y-4">
      {sortedPosts.length > 0 ? (
        sortedPosts.map((post) => {
          // Generate or retrieve username color
          if (!usernameColors.current[post.author_name]) {
            usernameColors.current[post.author_name] = getRandomColor();
          }
          const usernameColor = usernameColors.current[post.author_name];

          return (
            <div key={post.id} className="bg-white p-4 rounded-lg relative">
              {/* Post Header */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-800 text-base">
                  <span style={{ color: usernameColor }}>
                    @{post.author_name || "Anonymous"}
                  </span>{" "}
                  — {post.post_title}
                </h3>

                {/* Delete Post Button */}
                {auth.user?.name === post.author_name && (
                  <button
                    onClick={() => deletePost(post.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <RiDeleteBin6Fill size={16} />
                  </button>
                )}
              </div>

              {/* Post Content */}
              <p className="text-sm text-gray-700 mb-3">
                {formatPostContent(post.post_content)}
              </p>

              {/* Post Image */}
              {/* {post.post_image && (
                <img
                  src={post.post_image}
                  alt="Post"
                  className="w-40 h-40 object-cover rounded-lg mb-3 cursor-pointer"
                  onClick={() => openModal(post.post_image)}
                />
              )} */}
              {post.post_image && (
                <img
                  src={post.post_image}
                  alt="Post"
                  className="w-40 h-40 object-cover rounded-lg mb-3 cursor-pointer"
                  onError={(e) => {
                    console.error("Image load error details:", {
                      errorEvent: e,
                      errorTarget: e.target,
                      src: e.target.src,
                      naturalWidth: e.target.naturalWidth,
                      naturalHeight: e.target.naturalHeight,
                    });

                    // Additional diagnostics
                    console.group("Image URL Diagnostics");
                    console.log("Original post image:", post.post_image);
                    console.log(
                      "Full image URL:",
                      GeneralHelpers.getImageUrl(post.post_image)
                    );
                    console.log("Current src attribute:", e.target.currentSrc);
                    console.groupEnd();
                  }}
                  onClick={() => openModal(post.post_image)}
                />
              )}

              {/* Post Actions */}
              <div className="flex justify-between items-center mt-5 text-gray-600">
                {/* Like and Comment Buttons */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      if (!auth.user) {
                        alert("Please login to like this post.");
                        return;
                      }
                      likePost(post.id);
                    }}
                    className="flex items-center text-sm hover:text-green2"
                  >
                    <RiThumbUpFill className="mr-1 text-sm" />
                    {post.likes_count} Likes
                  </button>

                  <button
                    onClick={() => {
                      if (!auth.user) {
                        alert("Please login to comment on this post.");
                        return;
                      }
                      toggleComments(post.id);
                    }}
                    className="flex items-center text-sm hover:text-green2"
                  >
                    <BiSolidCommentDetail className="mr-1 text-sm" />
                    {post.comment_count} Comments
                  </button>
                </div>

                {/* Time Display */}
                <div className="text-xs text-gray-500">
                  {formatTimeAgo(post.created_at)}
                </div>
              </div>

              {/* Comments Section */}
              {expandedPostComments[post.id] && (
                <div className="mt-4 border-t pt-3">
                  {/* Comment Input */}
                  <div className="flex mb-3">
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      value={commentInputs[post.id] || ""}
                      onChange={(e) =>
                        setCommentInputs((prev) => ({
                          ...prev,
                          [post.id]: e.target.value,
                        }))
                      }
                      className="flex-grow p-2 border rounded focus:outline-none mr-2"
                    />
                    <button
                      onClick={() => addComment(post.id)}
                      className="bg-green text-white p-2 rounded"
                    >
                      <RiSendPlaneLine />
                    </button>
                  </div>

                  {/* Comments List */}
                  {postComments[post.id]?.map((comment) => (
                    <div
                      key={comment.id}
                      className="bg-gray-100 p-2 rounded mb-2 flex justify-between items-center"
                    >
                      <div>
                        <p className="text-xs text-gray-500">
                          {comment.created_by_name} •{" "}
                          {formatTimeAgo(comment.created_at)}
                        </p>
                        <p className="text-sm">{comment.content}</p>
                      </div>
                      {auth.user?.name === comment.created_by_name && (
                        <button
                          onClick={() => deleteComment(post.id, comment.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <RiDeleteBin6Fill size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })
      ) : (
        <div className="text-center text-sm text-gray-500 bg-white p-4 rounded-lg shadow-md">
          No posts yet. Be the first to start a conversation!
        </div>
      )}
    </div>
  );
};

export default PostList;
