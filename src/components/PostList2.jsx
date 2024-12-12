import React, { useState, useEffect, useRef } from "react";

import {
  RiUserLine,
  RiDeleteBin6Fill,
  RiThumbUpFill,
  RiSendPlaneLine,
} from "react-icons/ri";
import { BiSolidCommentDetail } from "react-icons/bi";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-toastify";
import axiosInstance from "../api/axios";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const getRandomColor = () => {
  return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
};
function highlightMentions(text) {
  const mentionRegex = /(@\w+)/g; // Match any word starting with '@'

  return text.split(mentionRegex).map((part, index) => {
    if (part.match(mentionRegex)) {
      const randomColor = getRandomColor();
      return (
        <span key={index} style={{ color: randomColor }}>
          {part}
        </span>
      );
    }
    return part; // Return the non-mention part as plain text
  });
}
const PostList = ({
  posts,
  auth,
  deletePost,
  likePost,
  openModal,
  setPosts,
}) => {
  const usernameColors = useRef({});
  const axiosPrivate = useAxiosPrivate();
  const [expandedPostComments, setExpandedPostComments] = useState({});
  const [postComments, setPostComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});
  const [isExpanded, setIsExpanded] = useState(false);

  // Function to format post content
  const formatPostContent = (content, limit = 100) => {
    // Replace newlines with <br /> for rendering
    const formattedContent = content.replace(/\n|\r/g, "<br />");
    // Limit the content to 200 words if not expanded
    if (!isExpanded) {
      const words = formattedContent.split(" ");
      return words.length > limit
        ? words.slice(0, limit).join(" ") + "..."
        : formattedContent;
    }
    return formattedContent;
  };

  const formatTimeAgo = (createdAt) => {
    try {
      return formatDistanceToNow(new Date(createdAt), { addSuffix: true });
    } catch (error) {
      console.error("Error formatting time:", error);
      return createdAt;
    }
  };

  // Fetch comments for a specific post
  const fetchComments = async (postId) => {
    try {
      const response = await axiosInstance.get(`posts/${postId}/comments/`);
      setPostComments((prev) => ({
        ...prev,
        [postId]: response.data,
      }));
      return response.data;
    } catch (error) {
      console.error("Error fetching comments:", error);
      toast.error("Failed to fetch comments");
      return [];
    }
  };

  // Toggle comments visibility
  const toggleComments = async (postId) => {
    if (!expandedPostComments[postId]) {
      await fetchComments(postId);
    }

    setExpandedPostComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  // Add a comment
  const addComment = async (postId) => {
    const commentText = commentInputs[postId];

    if (!commentText || !commentText.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    if (!auth.user) {
      toast.error("Please log in to comment");
      return;
    }

    try {
      const response = await axiosPrivate.post("/api/forum/comments/", {
        post_id: postId,
        post: postId,
        content: commentText,
      });

      // Refresh comments
      await fetchComments(postId);

      // Clear comment input
      setCommentInputs((prev) => ({
        ...prev,
        [postId]: "",
      }));

      // Update posts to increment comment count
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId
            ? { ...post, comment_count: (post.comment_count || 0) + 1 }
            : post
        )
      );

      //   toast.success("Comment added successfully");
    } catch (error) {
      console.error("Error adding comment:", error);
      toast.error("Failed to add comment");
    }
  };

  // Delete a comment
  const deleteComment = async (postId, commentId) => {
    try {
      await axiosPrivate.delete(`/api/forum/comments/${commentId}/`);

      // Refresh comments
      await fetchComments(postId);

      // Update posts to decrement comment count
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId
            ? {
                ...post,
                comment_count: Math.max((post.comment_count || 0) - 1, 0),
              }
            : post
        )
      );

      //   toast.success("Comment deleted successfully");
    } catch (error) {
      console.error("Error deleting comment:", error);
      toast.error("Failed to delete comment");
    }
  };

  // Sort posts by `created_at` in descending order (newest first)
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );

  //   return (
  //     <div className="space-y-4">
  //       {sortedPosts.length > 0 ? (
  //         sortedPosts.map((post) => (
  //           <div key={post.id} className="bg-white p-3 rounded-lg">
  //             {/* Post header */}
  //             <div className="flex items-center mb-3">
  //               <RiUserLine className="text-gray-500 mr-2 text-lg" />
  //               <div className="flex-grow">
  //                 <div className="flex justify-between items-center">
  //                   <div>
  //                     <h3 className="font-bold text-sm text-gray-800">
  //                       {post.author_name || "Anonymous"}
  //                     </h3>
  //                     <p className="text-xs text-gray-500">
  //                       {formatTimeAgo(post.created_at)}
  //                     </p>
  //                   </div>
  //                   {auth.user?.name === post.author_name && (
  //                     <button
  //                       onClick={() => deletePost(post.id)}
  //                       className="text-red-500 hover:text-red-700"
  //                     >
  //                       <RiDeleteBin6Fill size={16} />
  //                     </button>
  //                   )}
  //                 </div>
  //               </div>
  //             </div>

  //             {/* Post content */}
  //             <h4 className="text-base font-semibold mb-2">{post.post_title}</h4>
  //             {/* <p className="text-sm text-gray-700 mb-3">{post.post_content}</p> */}
  //             <p
  //               className="text-sm text-gray-700 mb-3"
  //               dangerouslySetInnerHTML={{
  //                 __html: formatPostContent(post.post_content),
  //               }}
  //             ></p>

  //             {/* Read More / Read Less button */}
  //             {post.post_content.split(" ").length > 100 && (
  //               <button
  //                 onClick={() => setIsExpanded(!isExpanded)}
  //                 className="text-green2 hover:underline text-sm mb-5"
  //               >
  //                 {isExpanded ? "Read Less" : "Read More"}
  //               </button>
  //             )}

  //             {post.post_image && (
  //               <img
  //                 src={post.post_image}
  //                 alt="Post"
  //                 className="w-40 h-40 object-cover rounded-lg mb-3 cursor-pointer"
  //                 onClick={() => openModal(post.post_image)}
  //               />
  //             )}

  //             {/* Post actions */}
  //             <div className="flex justify-between items-center text-gray-600">
  //               <div className="flex items-center space-x-3">
  //                 <button
  //                   onClick={() => likePost(post.id)}
  //                   className="flex items-center text-sm hover:text-blue-600"
  //                 >
  //                   <RiThumbUpFill className="mr-1 text-sm" />
  //                   {post.likes_count} Likes
  //                 </button>
  //                 <button
  //                   onClick={() => toggleComments(post.id)}
  //                   className="flex items-center text-sm hover:text-green-600"
  //                 >
  //                   <BiSolidCommentDetail className="mr-1 text-sm" />
  //                   {post.comment_count} Comments
  //                 </button>
  //               </div>
  //             </div>

  //             {/* Comments section */}
  //             {expandedPostComments[post.id] && (
  //               <div className="mt-4 border-t pt-3">
  //                 {/* Comment Input */}
  //                 <div className="flex mb-3">
  //                   <input
  //                     type="text"
  //                     placeholder="Write a comment..."
  //                     value={commentInputs[post.id] || ""}
  //                     onChange={(e) =>
  //                       setCommentInputs((prev) => ({
  //                         ...prev,
  //                         [post.id]: e.target.value,
  //                       }))
  //                     }
  //                     className="flex-grow p-2 border rounded mr-2"
  //                   />
  //                   <button
  //                     onClick={() => addComment(post.id)}
  //                     className="bg-green text-white p-2 rounded"
  //                   >
  //                     <RiSendPlaneLine />
  //                   </button>
  //                 </div>

  //                 {/* Comments List */}
  //                 {postComments[post.id]?.map((comment) => (
  //                   <div
  //                     key={comment.id}
  //                     className="bg-gray-100 p-2 rounded mb-2 flex justify-between items-center"
  //                   >
  //                     <div>
  //                       <p className="text-xs text-gray-500">
  //                         {comment.created_by_name} •{" "}
  //                         {formatTimeAgo(comment.created_at)}
  //                       </p>
  //                       <p className="text-sm">{comment.content}</p>
  //                     </div>
  //                     {auth.user?.name === comment.created_by_name && (
  //                       <button
  //                         onClick={() => deleteComment(post.id, comment.id)}
  //                         className="text-red-500 hover:text-red-700"
  //                       >
  //                         <RiDeleteBin6Fill size={16} />
  //                       </button>
  //                     )}
  //                   </div>
  //                 ))}
  //               </div>
  //             )}
  //           </div>
  //         ))
  //       ) : (
  //         <div className="text-center text-sm text-gray-500 bg-white p-4 rounded-lg shadow-md">
  //           No posts yet. Be the first to start a conversation!
  //         </div>
  //       )}
  //     </div>
  //   );
  // };

  return (
    <div className="space-y-4">
      {sortedPosts.length > 0 ? (
        sortedPosts.map((post) => {
          // Assign a random color to each username if it doesn't already exist
          if (!usernameColors.current[post.author_name]) {
            usernameColors.current[post.author_name] = getRandomColor();
          }
          const usernameColor = usernameColors.current[post.author_name];

          return (
            <div key={post.id} className="bg-white p-4 rounded-lg ">
              {/* Post Header: Username and Title */}
              <div className="mb-2">
                <h3 className="font-semibold text-gray-800 text-base">
                  <span
                    style={{ color: usernameColor }} // Dynamic color styling
                  >
                    @{post.author_name || "Anonymous"}
                  </span>{" "}
                  — {post.post_title}
                </h3>
              </div>

              {/* Post Content */}
              <p
                className="text-sm text-gray-700 mb-3"
                dangerouslySetInnerHTML={{
                  __html: formatPostContent(post.post_content),
                }}
              ></p>

              {/* Post Image */}
              {post.post_image && (
                <img
                  src={post.post_image}
                  alt="Post"
                  className="w-40 h-40 object-cover rounded-lg mb-3 cursor-pointer"
                  onClick={() => openModal(post.post_image)}
                />
              )}

              {/* Time Display */}
              <div className="flex justify-end text-xs text-gray-500">
                {formatTimeAgo(post.created_at)}
              </div>

              {/* Post Actions */}
              <div className="flex justify-between items-center mt-3 text-gray-600">
                <div className="flex items-center space-x-3">
                  {/* Like Button */}
                  <button
                    onClick={() => {
                      if (!auth.user) {
                        alert("Please login to like this post.");
                        return;
                      }
                      likePost(post.id);
                    }}
                    className="flex items-center text-sm hover:text-blue-600"
                  >
                    <RiThumbUpFill className="mr-1 text-sm" />
                    {post.likes_count} Likes
                  </button>

                  {/* Comment Button */}
                  <button
                    onClick={() => {
                      if (!auth.user) {
                        alert("Please login to comment on this post.");
                        return;
                      }
                      toggleComments(post.id);
                    }}
                    className="flex items-center text-sm hover:text-green"
                  >
                    <BiSolidCommentDetail className="mr-1 text-sm" />
                    {post.comment_count} Comments
                  </button>
                </div>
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
