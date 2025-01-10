// import React, { useState } from "react";
// import { RiUserLine, RiDeleteBin6Fill, RiThumbUpFill } from "react-icons/ri";
// import { BiSolidSend } from "react-icons/bi";
// import { FaComment } from "react-icons/fa";
// import PostUtils from "../components/CommunityPostUtils";
// import { toast } from "react-toastify";

// const PostList = ({
//   posts,
//   auth,
//   deletePost,
//   likePost,
//   openModal,
//   setPosts,
// }) => {
//   const [expandedPostComments, setExpandedPostComments] = useState({});
//   const [postComments, setPostComments] = useState({});
//   const [commentInputs, setCommentInputs] = useState({});

//   const {
//     formatPostContent,
//     formatTimeAgo,
//     fetchComments,
//     toggleComments,
//     addComment,
//     deleteComment,
//   } = PostUtils({
//     auth,
//     expandedPostComments,
//     setExpandedPostComments,
//     postComments,
//     setPostComments,
//     commentInputs,
//     setCommentInputs,
//     setPosts,
//   });

//   const sortedPosts = [...posts].sort(
//     (a, b) => new Date(b.created_at) - new Date(a.created_at)
//   );

//   return (
//     <div className="space-y-3 bg-gray-50">
//       {sortedPosts.length > 0 ? (
//         sortedPosts.map((post) => {
//           return (
//             <div key={post.id} className="bg-white p-5 rounded-lg relative">
//               {/* Post Header */}
//               <div className="flex justify-between items-center mb-2">
//                 <h3 className="font-semibold text-base">
//                   <span className=" text-blue-500 py-1">
//                     @{post.author_name || "Anonymous"}
//                   </span>{" "}
//                   {post.post_title}
//                 </h3>

//                 {/* Delete Post Button */}
//                 {auth.user?.name === post.author_name && (
//                   <button
//                     onClick={() => deletePost(post.id)}
//                     className="text-red-400 hover:text-red-600"
//                   >
//                     <RiDeleteBin6Fill size={16} />
//                   </button>
//                 )}
//               </div>

//               {/* Post Content */}
//               <p className="text-base text-gray-700 mb-3">
//                 {formatPostContent(post.post_content)}
//               </p>

//               {/* Post Image */}
//               {post.post_image && (
//                 <img
//                   src={post.post_image}
//                   alt="Post"
//                   className="w-auto h-40 object-cover rounded-lg mb-3 cursor-pointer"
//                   onClick={() => openModal(post.post_image)}
//                 />
//               )}

//               {/* Post Actions */}
//               <div className="flex justify-between items-center mt-5 text-black1/30">
//                 <div className="flex items-center space-x-3">
//                   {/* Like Button */}
//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         toast.info("Please login to like this post.");
//                         return;
//                       }
//                       likePost(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green-500"
//                   >
//                     <RiThumbUpFill className="mr-1 text-sm" />
//                     {post.likes_count}
//                   </button>

//                   {/* Comment Button */}
//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         toast.info("Please login to comment on this post.");
//                         return;
//                       }
//                       toggleComments(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green-500"
//                   >
//                     <FaComment className="mr-1 text-sm" />
//                     {post.comment_count}
//                   </button>
//                 </div>

//                 {/* Time Display */}
//                 <div className="text-xs text-gray-300 text-thin">
//                   {formatTimeAgo(post.created_at)}
//                 </div>
//               </div>

//               {/* Comments Section */}
//               {expandedPostComments[post.id] && (
//                 <div className="mt-4 border- pt-1">
//                   <div className="flex items-end mb-3">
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
//                       className="flex-grow p-1 pb-2 border-b rounded focus:outline-none mr-2 placeholder:text-sm placeholder:text-gray-300"
//                     />
//                     <button
//                       onClick={() => addComment(post.id)}
//                       className="bg-lime2 text-white px-2 rounded h-7"
//                     >
//                       <BiSolidSend className="text-sm" />
//                     </button>
//                   </div>

//                   {/* Comments List */}
//                   {postComments[post.id]?.map((comment) => (
//                     <div
//                       key={comment.id}
//                       className="bg-lime2/10 p-3 px-4 rounded-md mb-2 flex justify-between items-center"
//                     >
//                       <div>
//                         <p className="text-xs text-black1/40">
//                           {comment.created_by_name} •{" "}
//                           {formatTimeAgo(comment.created_at)}
//                         </p>
//                         <p className="text-sm">{comment.content}</p>
//                       </div>
//                       {auth.user?.name === comment.created_by_name && (
//                         <button
//                           onClick={() => deleteComment(post.id, comment.id)}
//                           className="text-red-400 hover:text-red-600"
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

// ==========================================================

// import React, { useState } from "react";
// import { RiUserLine, RiDeleteBin6Fill, RiThumbUpFill } from "react-icons/ri";
// import { BiSolidSend } from "react-icons/bi";
// import { FaComment } from "react-icons/fa";
// import PostUtils from "../components/CommunityPostUtils";
// import { toast } from "react-toastify";

// const PostList = ({
//   posts,
//   auth,
//   deletePost,
//   likePost,
//   openModal,
//   setPosts,
// }) => {
//   const [expandedPostComments, setExpandedPostComments] = useState({});
//   const [postComments, setPostComments] = useState({});
//   const [commentInputs, setCommentInputs] = useState({});

//   const {
//     formatPostContent,
//     formatTimeAgo,
//     fetchComments,
//     toggleComments,
//     addComment,
//     deleteComment,
//   } = PostUtils({
//     auth,
//     expandedPostComments,
//     setExpandedPostComments,
//     postComments,
//     setPostComments,
//     commentInputs,
//     setCommentInputs,
//     setPosts,
//   });

//   const sortedPosts = [...posts].sort(
//     (a, b) => new Date(b.created_at) - new Date(a.created_at)
//   );

//   // Helper function to generate random color
//   const generateRandomColor = () => {
//     const letters = "0123456789ABCDEF";
//     let color = "#";
//     for (let i = 0; i < 6; i++) {
//       color += letters[Math.floor(Math.random() * 16)];
//     }
//     return color;
//   };

//   return (
//     <div className="space-y-3 bg-gray-50">
//       {sortedPosts.length > 0 ? (
//         sortedPosts.map((post) => {
//           const randomColor = generateRandomColor(); // Generate random color for each post

//           return (
//             <div key={post.id} className="bg-white p-5 rounded-lg relative">
//               {/* Post Header */}
//               <div className="flex justify-between items-center mb-2">
//                 <h3 className="font-semibold text-base">
//                   <span className="py-1 text-purple-900">
//                     @{post.author_name || "Anonymous"}
//                   </span>{" "}
//                   {post.post_title}
//                 </h3>

//                 {/* Delete Post Button */}
//                 {auth.user?.username === post.author_name && (
//                   <button
//                     onClick={() => deletePost(post.id)}
//                     className="text-red-400 hover:text-red-600"
//                   >
//                     <RiDeleteBin6Fill size={16} />
//                   </button>
//                 )}
//               </div>

//               {/* Post Content */}
//               <p className="text-base text-gray-700 mb-3">
//                 {formatPostContent(post.post_content)}
//               </p>

//               {/* Post Image */}
//               {post.post_image && (
//                 <img
//                   src={post.post_image}
//                   alt="Post"
//                   className="w-auto h-40 object-cover rounded-lg mb-3 cursor-pointer"
//                   onClick={() => openModal(post.post_image)}
//                 />
//               )}

//               {/* Post Actions */}
//               <div className="flex justify-between items-center mt-5 text-black1/50">
//                 <div className="flex items-center space-x-3">
//                   {/* Like Button */}
//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         toast.info("Please login to like this post.");
//                         return;
//                       }
//                       likePost(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green"
//                   >
//                     <RiThumbUpFill className="mr-1 text-sm" />
//                     {post.likes_count}
//                   </button>

//                   {/* Comment Button */}
//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         toast.info("Please login to comment on this post.");
//                         return;
//                       }
//                       toggleComments(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green"
//                   >
//                     <FaComment className="mr-1 text-sm" />
//                     {post.comment_count}
//                   </button>
//                 </div>

//                 {/* Time Display */}
//                 <div className="text-xs text-black1/50 text-thin">
//                   {formatTimeAgo(post.created_at)}
//                 </div>
//               </div>

//               {/* Comments Section */}
//               {expandedPostComments[post.id] && (
//                 <div className="mt-4 border- pt-1">
//                   <div className="flex items-end mb-3">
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
//                       className="flex-grow p-1 pb-2 border-b rounded focus:outline-none mr-2 placeholder:text-sm placeholder:text-black1/50"
//                     />
//                     <button
//                       onClick={() => addComment(post.id)}
//                       className="bg-green text-white px-2 rounded h-7"
//                     >
//                       <BiSolidSend className="text-sm" />
//                     </button>
//                   </div>

//                   {/* Comments List */}
//                   {postComments[post.id]?.map((comment) => (
//                     <div
//                       key={comment.id}
//                       className="bg-lime2/10 p-3 px-4 rounded-md mb-2 flex justify-between items-center"
//                     >
//                       <div>
//                         <p className="text-xs text-black1/50">
//                           {comment.created_by_name} •{" "}
//                           {formatTimeAgo(comment.created_at)}
//                         </p>
//                         <p className="text-sm">{comment.content}</p>
//                       </div>
//                       {auth.user?.username === comment.created_by_name && (
//                         <button
//                           onClick={() => deleteComment(post.id, comment.id)}
//                           className="text-red-400 hover:text-red-600"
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

// import React, { useState } from "react";
// import { RiUserLine, RiDeleteBin6Fill, RiThumbUpFill } from "react-icons/ri";
// import { BiSolidSend } from "react-icons/bi";
// import { FaComment } from "react-icons/fa";
// import PostUtils from "../components/CommunityPostUtils";
// import { toast } from "react-toastify";

// const PostList = ({
//   posts,
//   auth,
//   deletePost,
//   likePost,
//   openModal,
//   setPosts,
// }) => {
//   const [expandedPostComments, setExpandedPostComments] = useState({});
//   const [postComments, setPostComments] = useState({});
//   const [commentInputs, setCommentInputs] = useState({});

//   const {
//     formatPostContent,
//     formatTimeAgo,
//     fetchComments,
//     toggleComments,
//     addComment,
//     deleteComment,
//     fetchPostsByUsername,
//   } = PostUtils({
//     auth,
//     expandedPostComments,
//     setExpandedPostComments,
//     postComments,
//     setPostComments,
//     commentInputs,
//     setCommentInputs,
//     setPosts,
//   });

//   const handleUsernameClick = (username) => {
//     fetchPostsByUsername(username);
//   };

//   const sortedPosts = [...posts].sort(
//     (a, b) => new Date(b.created_at) - new Date(a.created_at)
//   );

//   const generateRandomColor = () => {
//     const letters = "0123456789ABCDEF";
//     let color = "#";
//     for (let i = 0; i < 6; i++) {
//       color += letters[Math.floor(Math.random() * 16)];
//     }
//     return color;
//   };

//   return (
//     <div className="space-y-3 bg-gray-50">
//       {sortedPosts.length > 0 ? (
//         sortedPosts.map((post) => {
//           const randomColor = generateRandomColor();

//           return (
//             <div key={post.id} className="bg-white p-5 rounded-lg relative">
//               <div className="flex justify-between items-center mb-2">
//                 <h3 className="font-semibold text-base">
//                   <span
//                     className="py-1 text-purple-900 cursor-pointer hover:underline"
//                     onClick={() => handleUsernameClick(post.author_name)}
//                   >
//                     @{post.author_name || "Anonymous"}
//                   </span>{" "}
//                   {post.post_title}
//                 </h3>

//                 {auth.user?.username === post.author_name && (
//                   <button
//                     onClick={() => deletePost(post.id)}
//                     className="text-red-400 hover:text-red-600"
//                   >
//                     <RiDeleteBin6Fill size={16} />
//                   </button>
//                 )}
//               </div>

//               <p className="text-base text-gray-700 mb-3">
//                 {formatPostContent(post.post_content)}
//               </p>

//               {post.post_image && (
//                 <img
//                   src={post.post_image}
//                   alt="Post"
//                   className="w-auto h-40 object-cover rounded-lg mb-3 cursor-pointer"
//                   onClick={() => openModal(post.post_image)}
//                 />
//               )}

//               <div className="flex justify-between items-center mt-5 text-black1/50">
//                 <div className="flex items-center space-x-3">
//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         toast.info("Please login to like this post.");
//                         return;
//                       }
//                       likePost(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green"
//                   >
//                     <RiThumbUpFill className="mr-1 text-sm" />
//                     {post.likes_count}
//                   </button>

//                   <button
//                     onClick={() => {
//                       if (!auth.user) {
//                         toast.info("Please login to comment on this post.");
//                         return;
//                       }
//                       toggleComments(post.id);
//                     }}
//                     className="flex items-center text-sm hover:text-green"
//                   >
//                     <FaComment className="mr-1 text-sm" />
//                     {post.comment_count}
//                   </button>
//                 </div>

//                 <div className="text-xs text-black1/50 text-thin">
//                   {formatTimeAgo(post.created_at)}
//                 </div>
//               </div>

//               {expandedPostComments[post.id] && (
//                 <div className="mt-4 pt-1">
//                   <div className="flex items-end mb-3">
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
//                       className="flex-grow p-1 pb-2 border-b rounded focus:outline-none mr-2 placeholder:text-sm placeholder:text-black1/50"
//                     />
//                     <button
//                       onClick={() => addComment(post.id)}
//                       className="bg-green text-white px-2 rounded h-7"
//                     >
//                       <BiSolidSend className="text-sm" />
//                     </button>
//                   </div>

//                   {postComments[post.id]?.map((comment) => (
//                     <div
//                       key={comment.id}
//                       className="bg-lime2/10 p-3 px-4 rounded-md mb-2 flex justify-between items-center"
//                     >
//                       <div>
//                         <p className="text-xs text-black1/50">
//                           <span
//                             className="cursor-pointer hover:underline"
//                             onClick={() =>
//                               handleUsernameClick(comment.created_by_name)
//                             }
//                           >
//                             {comment.created_by_name}
//                           </span>{" "}
//                           • {formatTimeAgo(comment.created_at)}
//                         </p>
//                         <p className="text-sm">{comment.content}</p>
//                       </div>
//                       {auth.user?.username === comment.created_by_name && (
//                         <button
//                           onClick={() => deleteComment(post.id, comment.id)}
//                           className="text-red-400 hover:text-red-600"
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

import React, { useState } from "react";
import { RiUserLine, RiDeleteBin6Fill, RiThumbUpFill } from "react-icons/ri";
import { BiSolidSend } from "react-icons/bi";
import { FaComment } from "react-icons/fa";
import PostUtils from "../components/CommunityPostUtils";
import { toast } from "react-toastify";

const PostList = ({
  posts,
  auth,
  deletePost,
  likePost,
  openModal,
  setPosts,
}) => {
  const [expandedPostComments, setExpandedPostComments] = useState({});
  const [postComments, setPostComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  const {
    formatPostContent,
    formatTimeAgo,
    fetchComments,
    toggleComments,
    addComment,
    deleteComment,
    fetchPostsByUsername,
    formatImageUrl,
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

  const handleUsernameClick = (username) => {
    fetchPostsByUsername(username);
  };

  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );

  const generateRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  return (
    <div className="space-y-3 bg-gray-50">
      {sortedPosts.length > 0 ? (
        sortedPosts.map((post) => {
          const randomColor = generateRandomColor();
          const formattedImageUrl = formatImageUrl(post.post_image);

          return (
            <div key={post.id} className="bg-white p-5 rounded-lg relative">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-base">
                  <span
                    className="py-1 text-purple-900 cursor-pointer hover:underline"
                    onClick={() => handleUsernameClick(post.author_name)}
                  >
                    @{post.author_name || "Anonymous"}
                  </span>{" "}
                  {post.post_title}
                </h3>

                {auth.user?.username === post.author_name && (
                  <button
                    onClick={() => deletePost(post.id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    <RiDeleteBin6Fill size={16} />
                  </button>
                )}
              </div>

              <p className="text-base text-gray-700 mb-3">
                {formatPostContent(post.post_content)}
              </p>

              {formattedImageUrl && (
                <img
                  src={formattedImageUrl}
                  alt="Post"
                  className="w-auto h-40 object-cover rounded-lg mb-3 cursor-pointer"
                  onClick={() => openModal(formattedImageUrl)}
                />
              )}

              <div className="flex justify-between items-center mt-5 text-black1/50">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      if (!auth.user) {
                        toast.info("Please login to like this post.");
                        return;
                      }
                      likePost(post.id);
                    }}
                    className="flex items-center text-sm hover:text-green"
                  >
                    <RiThumbUpFill className="mr-1 text-sm" />
                    {post.likes_count}
                  </button>

                  <button
                    onClick={() => {
                      if (!auth.user) {
                        toast.info("Please login to comment on this post.");
                        return;
                      }
                      toggleComments(post.id);
                    }}
                    className="flex items-center text-sm hover:text-green"
                  >
                    <FaComment className="mr-1 text-sm" />
                    {post.comment_count}
                  </button>
                </div>

                <div className="text-xs text-black1/50 text-thin">
                  {formatTimeAgo(post.created_at)}
                </div>
              </div>

              {expandedPostComments[post.id] && (
                <div className="mt-4 pt-1">
                  <div className="flex items-end mb-3">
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
                      className="flex-grow p-1 pb-2 border-b rounded focus:outline-none mr-2 placeholder:text-sm placeholder:text-black1/50"
                    />
                    <button
                      onClick={() => addComment(post.id)}
                      className="bg-green text-white px-2 rounded h-7"
                    >
                      <BiSolidSend className="text-sm" />
                    </button>
                  </div>

                  {postComments[post.id]?.map((comment) => (
                    <div
                      key={comment.id}
                      className="bg-lime2/10 p-3 px-4 rounded-md mb-2 flex justify-between items-center"
                    >
                      <div>
                        <p className="text-xs text-black1/50">
                          <span
                            className="cursor-pointer hover:underline"
                            onClick={() =>
                              handleUsernameClick(comment.created_by_name)
                            }
                          >
                            {comment.created_by_name}
                          </span>{" "}
                          • {formatTimeAgo(comment.created_at)}
                        </p>
                        <p className="text-sm">{comment.content}</p>
                      </div>
                      {auth.user?.username === comment.created_by_name && (
                        <button
                          onClick={() => deleteComment(post.id, comment.id)}
                          className="text-red-400 hover:text-red-600"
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
