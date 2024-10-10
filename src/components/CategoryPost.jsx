// import React, { useEffect, useState } from "react";
// import axiosInstance from "../api/axios";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import { useAuth } from "../hooks/useAuth";

// // Fake user data for the commenter (if needed)
// const fakeUser = {
//   name: "John Doe",
//   avatar:
//     "https://cdn.pixabay.com/photo/2023/01/28/20/23/ai-generated-7751688_640.jpg",
// };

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

// const CategoryPost = ({ categoryPosts }) => {
//   const axiosPrivate = useAxiosPrivate();
//   const { auth } = useAuth();
//   const [commentInputVisibility, setCommentInputVisibility] = useState({});
//   const [commentListVisibility, setCommentListVisibility] = useState({});
//   const [postVisibility, setPostVisibility] = useState({});
//   const [postsState, setPostsState] = useState([]);
//   const [commentText, setCommentText] = useState({});
//   const [postComments, setPostComments] = useState({});
//   const [isLoading, setIsLoading] = useState({});
//   const [isDeletingComment, setIsDeletingComment] = useState({});

//   useEffect(() => {
//     setPostsState(categoryPosts);
//   }, [categoryPosts]);

//   const handleCommentInputClick = (postId) => {
//     setCommentInputVisibility((prevVisibility) => ({
//       ...prevVisibility,
//       [postId]: !prevVisibility[postId],
//     }));
//   };

//   const handleCommentListClick = async (postId) => {
//     setCommentListVisibility((prevVisibility) => ({
//       ...prevVisibility,
//       [postId]: !prevVisibility[postId],
//     }));

//     if (!postComments[postId]) {
//       try {
//         const responseFetchComments = await fetchComments(postId);
//         setPostComments((prevComments) => ({
//           ...prevComments,
//           [postId]: responseFetchComments || [],
//         }));
//       } catch (error) {
//         toast.error("Failed to fetch comments");
//       }
//     }
//   };

//   const handleReadMoreClick = (postId) => {
//     setPostVisibility((prevVisibility) => ({
//       ...prevVisibility,
//       [postId]: !prevVisibility[postId],
//     }));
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

//   const handleCommentChange = (postId, text) => {
//     setCommentText((prevComments) => ({
//       ...prevComments,
//       [postId]: text,
//     }));
//   };

//   async function addComment(postId) {
//     try {
//       const response = await axiosPrivate.post("/api/forum/comments/", {
//         post_id: postId,
//         post: postId,
//         content: commentText[postId],
//       });
//       return response;
//     } catch (error) {
//       throw error;
//     }
//   }
//   const handleAddComment = async (postId) => {
//     if (!commentText[postId]?.trim()) {
//       toast.error("Please enter a comment");
//       return;
//     }

//     if (!auth.user) {
//       toast.error("Please login to add a comment");
//       return;
//     }

//     const toastId = toast.loading("Adding comment...");
//     setIsLoading((prev) => ({ ...prev, [postId]: true }));

//     try {
//       const response = await addComment(postId);

//       if (response && response.data) {
//         const newComment = {
//           id: response.data.id,
//           content: response.data.content,
//           created_at: response.data.created_at,
//           created_by_name: auth.user.name,
//           user: {
//             name: auth.user.name,
//             avatar: auth.user.avatar || fakeUser.avatar,
//           },
//         };

//         // Update comments and make sure comment list is visible
//         setPostComments((prevComments) => ({
//           ...prevComments,
//           [postId]: [...(prevComments[postId] || []), newComment],
//         }));

//         // Ensure comment list is visible
//         setCommentListVisibility((prev) => ({
//           ...prev,
//           [postId]: true,
//         }));

//         setCommentText((prevComments) => ({
//           ...prevComments,
//           [postId]: "",
//         }));

//         setPostsState((prevPosts) =>
//           prevPosts.map((post) =>
//             post.id === postId
//               ? {
//                   ...post,
//                   stats: {
//                     ...post.stats,
//                     comments: (post.stats.comments || 0) + 1,
//                   },
//                 }
//               : post
//           )
//         );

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
//       setIsLoading((prev) => ({ ...prev, [postId]: false }));
//     }
//   };

//   const handleDeleteComment = async (postId, commentId) => {
//     if (!auth.user) {
//       toast.error("Please login to delete comments");
//       return;
//     }

//     const toastId = toast.loading("Deleting comment...");
//     setIsDeletingComment((prev) => ({ ...prev, [commentId]: true }));

//     try {
//       await axiosPrivate.delete(`/api/forum/comments/${commentId}/`);

//       setPostComments((prevComments) => ({
//         ...prevComments,
//         [postId]: prevComments[postId].filter(
//           (comment) => comment.id !== commentId
//         ),
//       }));

//       setPostsState((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId
//             ? {
//                 ...post,
//                 stats: {
//                   ...post.stats,
//                   comments: Math.max((post.stats.comments || 0) - 1, 0),
//                 },
//               }
//             : post
//         )
//       );

//       toast.update(toastId, {
//         render: "Comment deleted successfully",
//         type: "success",
//         isLoading: false,
//         autoClose: 2000,
//       });
//     } catch (error) {
//       console.error(error);
//       toast.update(toastId, {
//         render: "Failed to delete comment",
//         type: "error",
//         isLoading: false,
//         autoClose: 2000,
//       });
//     } finally {
//       setIsDeletingComment((prev) => ({ ...prev, [commentId]: false }));
//     }
//   };

//   return (
//     <div>
//       {postsState.map((post, index) => (
//         <div
//           key={post.id}
//           className={`bg-zinc-800/30 rounded-md shadow-md p-4 ${
//             index < postsState.length - 1 ? "mb-4" : ""
//           }`}
//         >
//           <div className="flex items-center mb-6">
//             <img
//               src={post.user.profileImage}
//               alt="Profile"
//               className="w-10 h-10 rounded-full mr-4 object-cover"
//             />
//             <div>
//               <h2 className="font-medium text-white/95 mb-[2px]">
//                 {post.user.name}
//               </h2>
//               <p className="text-[13px] text-white/40 flex items-center space-x-1">
//                 <i className="ri-earth-fill"></i>
//                 <span>{post.user.visibility}</span>
//                 <span>•</span>
//                 <span>{post.user.timeAgo}</span>
//               </p>
//             </div>
//           </div>

//           <h1 className="text-white/95 mb-4 font-medium text-2xl">
//             {post.title}
//           </h1>

//           <p
//             className={`text-white/60 transition-all mb-2 px-1 ${
//               postVisibility[post.id] ? "" : "line-clamp-4"
//             }`}
//           >
//             {post.content}
//           </p>

//           {hasMoreThan115Words(post.content) && (
//             <button
//               onClick={() => handleReadMoreClick(post.id)}
//               className="text-white/60 mb-2 px-5 text-sm w-full text-center"
//             >
//               {postVisibility[post.id] ? "Hide" : "Read More"}
//             </button>
//           )}

//           {post.image && (
//             <img
//               src={post.image}
//               alt="Post"
//               className="w-full rounded-lg mb-4 object-cover"
//               style={{ height: "300px" }}
//             />
//           )}

//           <div className="flex justify-end text-sm text-white/60 mb-4 hover:underline cursor-pointer">
//             <span onClick={() => handleCommentListClick(post.id)}>
//               {post.stats.comments} Comments
//             </span>
//           </div>

//           <hr className="my-4 border-white/10" />

//           <div className="flex gap-2">
//             <button
//               className="flex items-center text-white/40 font-normal hover:text-lime1 px-4 py-2 rounded"
//               onClick={() => handleCommentInputClick(post.id)}
//             >
//               <i className="ri-chat-3-line mr-2"></i> Comment
//             </button>
//           </div>
//           {commentInputVisibility[post.id] && (
//             <div className="mt-4">
//               {auth.user ? (
//                 <>
//                   <textarea
//                     rows="2"
//                     placeholder="Write a comment..."
//                     className="w-full p-2 rounded-sm bg-black1 text-white/80 focus:outline-none placeholder:text-white/40"
//                     value={commentText[post.id] || ""}
//                     onChange={(e) =>
//                       handleCommentChange(post.id, e.target.value)
//                     }
//                   />
//                   <button
//                     onClick={() => handleAddComment(post.id)}
//                     className="bg-lime1 hover:bg-lime2 text-black1 font-semibold py-1 px-3 mt-2"
//                     disabled={isLoading[post.id]}
//                   >
//                     {isLoading[post.id] ? "Adding..." : "Add Comment"}
//                   </button>
//                 </>
//               ) : (
//                 <p className="text-red-500">Please log in to comment.</p>
//               )}
//             </div>
//           )}

//           {/* Comments list section - Always render, but conditionally show/hide */}
//           <div
//             className={`mt-4 ${commentListVisibility[post.id] ? "" : "hidden"}`}
//           >
//             {postComments[post.id]?.map((comment) => (
//               <div
//                 key={comment.id}
//                 className="flex flex-col mb-4 p-4 rounded-sm bg-black1"
//               >
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="text-white font-semibold">
//                     {comment.created_by_name || "Anonymous"}
//                   </span>
//                   <div className="flex items-center">
//                     <span className="text-xs text-gray-400 mr-2">
//                       {getRelativeTime(comment.created_at)}
//                     </span>
//                     {auth.user &&
//                       auth.user.name === comment.created_by_name && (
//                         <button
//                           onClick={() =>
//                             handleDeleteComment(post.id, comment.id)
//                           }
//                           disabled={isDeletingComment[comment.id]}
//                           className="text-red-500 hover:text-red-400 text-sm"
//                         >
//                           {isDeletingComment[comment.id] ? (
//                             "Deleting..."
//                           ) : (
//                             <i className="ri-delete-bin-line"></i>
//                           )}
//                         </button>
//                       )}
//                   </div>
//                 </div>
//                 <p className="text-gray-300">{comment.content}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default CategoryPost;
