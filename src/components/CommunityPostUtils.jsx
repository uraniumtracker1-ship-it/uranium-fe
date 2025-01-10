// import { useState } from "react";
// import { formatDistanceToNow } from "date-fns";
// import { toast } from "react-toastify";
// import axiosInstance from "../api/axios";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import PostList from "./PostList2";
// import CommunitySidebarLatestNews from "./CommunitySidebarLatestNews";
// import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
// import GeneralHelpers from "../utils/general-helpers";
// import { useCommunityPostUtils } from "../context/CommunityPostUtilsContext";
// const PostUtils = ({
//   auth,
//   expandedPostComments,
//   setExpandedPostComments,
//   postComments,
//   setPostComments,
//   commentInputs,
//   setCommentInputs,
//   setPosts,
// }) => {
//   const axiosPrivate = useAxiosPrivate();
//   const context = useSidebarLatestNews() || {};
//   const { updateNewsData } = context;

//   const postContext = useCommunityPostUtils() || {};
//   const { updatePostCommentData } = postContext;

//   // Content detection and rendering
//   // const detectAndRenderContent = (text) => {
//   //   const urlRegex = /(https?:\/\/[^\s]+)/g;
//   //   const mentionRegex = /(@\w+)/g;
//   //   const hashtagRegex = /(#\w+)/g;
//   //   const dollarWordRegex = /(\$\w+)/g;

//   //   // Extract hashtags
//   //   const extractHashtags = (text) => {
//   //     const hashtagRegex = /(?:^|\s)#(\w+)/g;
//   //     const hashtags = [];
//   //     let match;

//   //     while ((match = hashtagRegex.exec(text)) !== null) {
//   //       hashtags.push(match[1]);
//   //     }
//   //     return [...new Set(hashtags)];
//   //   };

//   //   // Function to check and render URLs
//   //   const renderUrls = (part) => {
//   //     const urlMatches = part.match(urlRegex);
//   //     if (urlMatches) {
//   //       return urlMatches.map((url, index) => (
//   //         <a
//   //           key={index}
//   //           href={url}
//   //           target="_blank"
//   //           rel="noopener noreferrer"
//   //           className="text-blue-600 hover:underline break-all"
//   //         >
//   //           {url}
//   //         </a>
//   //       ));
//   //     }
//   //     return part;
//   //   };

//   //   // Split the text by newlines first to preserve line breaks
//   //   const lines = text.split(/\r?\n/);

//   //   const hashtagClick = async (hashtag) => {
//   //     let resultHT = hashtag.replace("#", "");

//   //     try {
//   //       const response = await axiosInstance.get(
//   //         `/api/forum/posts/?hashtag=${resultHT}`,
//   //         {
//   //           headers: auth.accessToken
//   //             ? { Authorization: `Bearer ${auth.accessToken}` }
//   //             : {},
//   //         }
//   //       );

//   //       // Process each post to ensure image URLs are correctly formatted
//   //       const postsWithImage = response.data.map((post) => {
//   //         // Check if post has an image and if it's not already a full URL
//   //         const imageUrl = post.post_image
//   //           ? post.post_image.startsWith("http")
//   //             ? post.post_image // If it's already a full URL, keep it as is
//   //             : GeneralHelpers.getImageUrl(post.post_image) // If it's a path, convert to full URL
//   //           : null;

//   //         return {
//   //           ...post,
//   //           post_image: imageUrl,
//   //         };
//   //       });

//   //       setPosts(postsWithImage);
//   //       updateNewsData(resultHT);
//   //     } catch (error) {
//   //       console.error("Error fetching hashtag posts:", error);
//   //       setPosts([]);
//   //       toast.error("Failed to fetch posts for this hashtag");
//   //     }

//   //     return (
//   //       <>
//   //         <PostList
//   //           posts={posts}
//   //           setPosts={setPosts}
//   //           auth={auth}
//   //           deletePost={deletePost}
//   //           likePost={likePost}
//   //           openModal={openModal}
//   //           hashtag={hashtag} // Add this line
//   //         />

//   //         <CommunitySidebarLatestNews />
//   //       </>
//   //     );
//   //   };

//   //   return {
//   //     renderedContent: lines.map((line, lineIndex) => {
//   //       const parts = line.split(/(\s+)/);

//   //       const renderedParts = parts.map((part, index) => {
//   //         const urlResult = renderUrls(part);
//   //         if (urlResult !== part) return urlResult;

//   //         // Check for mentions
//   //         if (mentionRegex.test(part)) {
//   //           return (
//   //             <span
//   //               key={`${lineIndex}-${index}`}
//   //               className="text-green-600 font-bold"
//   //             >
//   //               {part}
//   //             </span>
//   //           );
//   //         }

//   //         // Check for hashtags
//   //         if (hashtagRegex.test(part)) {
//   //           return (
//   //             <span
//   //               key={`${lineIndex}-${index}`}
//   //               className="text-red-800 font-semibold bg-red-50 text-sm cursor-pointer hover:underline hover:bg-red-700 hover:text-white"
//   //               onClick={() => hashtagClick(part)}
//   //             >
//   //               {part}
//   //             </span>
//   //           );
//   //         }

//   //         // Check for $ words
//   //         if (dollarWordRegex.test(part)) {
//   //           return (
//   //             <span
//   //               key={`${lineIndex}-${index}`}
//   //               className="bg-pink-50 text-pink-800"
//   //             >
//   //               {part}
//   //             </span>
//   //           );
//   //         }

//   //         return part;
//   //       });

//   //       return (
//   //         <div key={lineIndex} className="break-words">
//   //           {renderedParts}
//   //         </div>
//   //       );
//   //     }),
//   //     hashtags: extractHashtags(text),
//   //   };
//   // };
//   const detectAndRenderContent = (text) => {
//     const urlRegex = /(https?:\/\/[^\s]+)/g;
//     const mentionRegex = /(@\w+)/g;
//     // Updated hashtag regex to handle consecutive hashtags
//     const hashtagRegex = /#\w+(?=#|$|\s)/g;
//     const dollarWordRegex = /(\$\w+)/g;

//     // Enhanced extractHashtags function
//     const extractHashtags = (text) => {
//       // First, handle consecutive hashtags by adding spaces between them
//       const textWithSpaces = text.replace(/(#\w+)(?=#)/g, "$1 ");

//       const hashtagRegex = /(?:^|\s)#(\w+)/g;
//       const hashtags = [];
//       let match;

//       while ((match = hashtagRegex.exec(textWithSpaces)) !== null) {
//         hashtags.push(match[1]);
//       }
//       return [...new Set(hashtags)];
//     };

//     // Function to separate consecutive hashtags for rendering
//     const separateHashtags = (text) => {
//       return text.replace(/(#\w+)(?=#)/g, "$1 ");
//     };

//     // Function to check and render URLs
//     const renderUrls = (part) => {
//       const urlMatches = part.match(urlRegex);
//       if (urlMatches) {
//         return urlMatches.map((url, index) => (
//           <a
//             key={index}
//             href={url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-600 hover:underline break-all"
//           >
//             {url}
//           </a>
//         ));
//       }
//       return part;
//     };

//     const hashtagClick = async (hashtag) => {
//       let resultHT = hashtag.replace("#", "");

//       try {
//         const response = await axiosInstance.get(
//           `/api/forum/posts/?hashtag=${resultHT}`,
//           {
//             headers: auth.accessToken
//               ? { Authorization: `Bearer ${auth.accessToken}` }
//               : {},
//           }
//         );

//         const postsWithImage = response.data.map((post) => {
//           const imageUrl = post.post_image
//             ? post.post_image.startsWith("http")
//               ? post.post_image
//               : GeneralHelpers.getImageUrl(post.post_image)
//             : null;

//           return {
//             ...post,
//             post_image: imageUrl,
//           };
//         });

//         setPosts(postsWithImage);
//         updateNewsData(resultHT);
//       } catch (error) {
//         console.error("Error fetching hashtag posts:", error);
//         setPosts([]);
//         toast.error("Failed to fetch posts for this hashtag");
//       }
//     };

//     // Split the text by newlines and process each line
//     const lines = text.split(/\r?\n/);

//     return {
//       renderedContent: lines.map((line, lineIndex) => {
//         // First separate any consecutive hashtags
//         const processedLine = separateHashtags(line);
//         const parts = processedLine.split(/(\s+)/);

//         const renderedParts = parts.map((part, index) => {
//           const urlResult = renderUrls(part);
//           if (urlResult !== part) return urlResult;

//           // Check for mentions
//           if (mentionRegex.test(part)) {
//             return (
//               <span
//                 key={`${lineIndex}-${index}`}
//                 className="text-green-600 font-bold"
//               >
//                 {part}
//               </span>
//             );
//           }

//           // Check for hashtags
//           if (part.startsWith("#")) {
//             const hashtag = part.match(/#\w+/)?.[0];
//             if (hashtag) {
//               return (
//                 <span
//                   key={`${lineIndex}-${index}`}
//                   className="text-red-800 font-semibold bg-red-50 text-sm cursor-pointer hover:underline hover:bg-red-700 hover:text-white"
//                   onClick={() => hashtagClick(hashtag)}
//                 >
//                   {hashtag}
//                 </span>
//               );
//             }
//           }

//           // Check for $ words
//           if (dollarWordRegex.test(part)) {
//             return (
//               <span
//                 key={`${lineIndex}-${index}`}
//                 className="bg-pink-50 text-pink-800"
//               >
//                 {part}
//               </span>
//             );
//           }

//           return part;
//         });

//         return (
//           <div key={lineIndex} className="break-words">
//             {renderedParts}
//           </div>
//         );
//       }),
//       hashtags: extractHashtags(text),
//     };
//   };
//   const formatPostContent = (content, limit = 100) => {
//     const words = content.split(" ");
//     const limitedContent =
//       words.length > limit ? words.slice(0, limit).join(" ") + "..." : content;

//     const { renderedContent } = detectAndRenderContent(limitedContent);
//     return <div>{renderedContent}</div>;
//   };

//   const formatTimeAgo = (createdAt) => {
//     try {
//       return formatDistanceToNow(new Date(createdAt), { addSuffix: true });
//     } catch (error) {
//       console.error("Error formatting time:", error);
//       return createdAt;
//     }
//   };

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

//   const toggleComments = async (postId) => {
//     if (!expandedPostComments[postId]) {
//       await fetchComments(postId);
//     }

//     setExpandedPostComments((prev) => ({
//       ...prev,
//       [postId]: !prev[postId],
//     }));
//   };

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

//       await fetchComments(postId);

//       setCommentInputs((prev) => ({
//         ...prev,
//         [postId]: "",
//       }));

//       setPosts((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId
//             ? { ...post, comment_count: (post.comment_count || 0) + 1 }
//             : post
//         )
//       );
//       updatePostCommentData(postId)
//     } catch (error) {
//       console.error("Error adding comment:", error);
//       toast.error("Failed to add comment");
//     }
//   };

//   const deleteComment = async (postId, commentId) => {
//     try {
//       await axiosPrivate.delete(`/api/forum/comments/${commentId}/`);
//       await fetchComments(postId);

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
//     } catch (error) {
//       console.error("Error deleting comment:", error);
//       toast.error("Failed to delete comment");
//     }
//   };

//   return {
//     formatPostContent,
//     formatTimeAgo,
//     fetchComments,
//     toggleComments,
//     addComment,
//     deleteComment,
//     detectAndRenderContent,
//     extractHashtags: (text) => {
//       const hashtagRegex = /(#\w+)/g;
//       const hashtags = text.match(hashtagRegex) || [];
//       return hashtags.map((tag) => tag.slice(1));
//     },
//   };
// };

// export default PostUtils;

// import { useState } from "react";
// import { formatDistanceToNow } from "date-fns";
// import { toast } from "react-toastify";
// import axiosInstance from "../api/axios";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import PostList from "./PostList2";
// import CommunitySidebarLatestNews from "./CommunitySidebarLatestNews";
// import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
// import GeneralHelpers from "../utils/general-helpers";
// import { useCommunityPostUtils } from "../context/CommunityPostUtilsContext";
// const PostUtils = ({
//   auth,
//   expandedPostComments,
//   setExpandedPostComments,
//   postComments,
//   setPostComments,
//   commentInputs,
//   setCommentInputs,
//   setPosts,
// }) => {
//   const axiosPrivate = useAxiosPrivate();
//   const context = useSidebarLatestNews() || {};
//   const { updateNewsData } = context;

//   const postContext = useCommunityPostUtils() || {};
//   const { updatePostCommentData } = postContext;

//   const detectAndRenderContent = (text) => {
//     const urlRegex = /(https?:\/\/[^\s]+)/g;
//     const mentionRegex = /(@\w+)/g;
//     const hashtagRegex = /#\w+(?=#|$|\s)/g;
//     const cashtagRegex = /\$[A-Za-z]+/g;

//     const extractTags = (text) => {
//       const hashtags = [];
//       const cashtags = [];

//       text.replace(hashtagRegex, (match) => {
//         hashtags.push(match.slice(1));
//         return match;
//       });

//       text.replace(cashtagRegex, (match) => {
//         cashtags.push(match.slice(1));
//         return match;
//       });

//       return {
//         hashtags: [...new Set(hashtags)],
//         cashtags: [...new Set(cashtags)],
//       };
//     };

//     const separateHashtags = (text) => {
//       return text.replace(/(#\w+)(?=#)/g, "$1 ");
//     };

//     const renderUrls = (part) => {
//       const urlMatches = part.match(urlRegex);
//       if (urlMatches) {
//         return urlMatches.map((url, index) => (
//           <a
//             key={index}
//             href={url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-600 hover:underline break-all"
//           >
//             {url}
//           </a>
//         ));
//       }
//       return part;
//     };

//     const tagClick = async (tag, type) => {
//       try {
//         const endpoint =
//           type === "hashtag"
//             ? `/api/forum/posts/?hashtag=${tag}`
//             : `/api/forum/posts/?cashtag=${tag}`;

//         const response = await axiosInstance.get(endpoint, {
//           headers: auth.accessToken
//             ? { Authorization: `Bearer ${auth.accessToken}` }
//             : {},
//         });

//         const postsWithImage = response.data.map((post) => ({
//           ...post,
//           post_image: post.post_image?.startsWith("http")
//             ? post.post_image
//             : post.post_image
//             ? GeneralHelpers.getImageUrl(post.post_image)
//             : null,
//         }));

//         setPosts(postsWithImage);
//         if (type === "hashtag") {
//           updateNewsData(tag);
//         } else {
//           updateNewsData(tag, "cashtag");
//         }
//       } catch (error) {
//         console.error(`Error fetching ${type} posts:`, error);
//         setPosts([]);
//         toast.error(`Failed to fetch posts for this ${type}`);
//       }
//     };

//     const lines = text.split(/\r?\n/);
//     const { hashtags, cashtags } = extractTags(text);

//     return {
//       renderedContent: lines.map((line, lineIndex) => {
//         const processedLine = separateHashtags(line);
//         const parts = processedLine.split(/(\s+)/);

//         const renderedParts = parts.map((part, index) => {
//           const urlResult = renderUrls(part);
//           if (urlResult !== part) return urlResult;

//           if (mentionRegex.test(part)) {
//             return (
//               <span
//                 key={`${lineIndex}-${index}`}
//                 className="text-green-600 font-bold"
//               >
//                 {part}
//               </span>
//             );
//           }

//           if (part.startsWith("#")) {
//             const hashtag = part.match(/#\w+/)?.[0];
//             if (hashtag) {
//               return (
//                 <span
//                   key={`${lineIndex}-${index}`}
//                   className="text-red-800 font-semibold bg-red-50 text-sm cursor-pointer hover:underline hover:bg-red-700 hover:text-white"
//                   onClick={() => tagClick(hashtag.slice(1), "hashtag")}
//                 >
//                   {hashtag}
//                 </span>
//               );
//             }
//           }

//           if (part.startsWith("$")) {
//             const cashtag = part.match(/\$[A-Za-z]+/)?.[0];
//             if (cashtag) {
//               return (
//                 <span
//                   key={`${lineIndex}-${index}`}
//                   className="bg-purple-50 text-blue-800 font-semibold text-sm cursor-pointer hover:underline hover:bg-blue-700 hover:text-white"
//                   onClick={() => tagClick(cashtag.slice(1), "cashtag")}
//                 >
//                   {cashtag}
//                 </span>
//               );
//             }
//           }

//           return part;
//         });

//         return (
//           <div key={lineIndex} className="break-words">
//             {renderedParts}
//           </div>
//         );
//       }),
//       hashtags,
//       cashtags,
//     };
//   };

//   const formatPostContent = (content, limit = 100) => {
//     const words = content.split(" ");
//     const limitedContent =
//       words.length > limit ? words.slice(0, limit).join(" ") + "..." : content;

//     const { renderedContent } = detectAndRenderContent(limitedContent);
//     return <div>{renderedContent}</div>;
//   };

//   const formatTimeAgo = (createdAt) => {
//     try {
//       return formatDistanceToNow(new Date(createdAt), { addSuffix: true });
//     } catch (error) {
//       console.error("Error formatting time:", error);
//       return createdAt;
//     }
//   };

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

//   const toggleComments = async (postId) => {
//     if (!expandedPostComments[postId]) {
//       await fetchComments(postId);
//     }

//     setExpandedPostComments((prev) => ({
//       ...prev,
//       [postId]: !prev[postId],
//     }));
//   };

//   // const addComment = async (postId) => {
//   //   const commentText = commentInputs[postId];

//   //   if (!commentText || !commentText.trim()) {
//   //     toast.error("Comment cannot be empty");
//   //     return;
//   //   }

//   //   if (!auth.user) {
//   //     toast.error("Please log in to comment");
//   //     return;
//   //   }

//   //   try {
//   //     const response = await axiosPrivate.post("/api/forum/comments/create/", {
//   //       post_id: postId,
//   //       post: postId,
//   //       content: commentText,
//   //     });

//   //     await fetchComments(postId);

//   //     setCommentInputs((prev) => ({
//   //       ...prev,
//   //       [postId]: "",
//   //     }));

//   //     setPosts((prevPosts) =>
//   //       prevPosts.map((post) =>
//   //         post.id === postId
//   //           ? { ...post, comment_count: (post.comment_count || 0) + 1 }
//   //           : post
//   //       )
//   //     );
//   //     updatePostCommentData(postId);
//   //   } catch (error) {
//   //     console.error("Error adding comment:", error);
//   //     toast.error("Failed to add comment");
//   //   }
//   // };
//   const addComment = async (postId) => {
//     const commentText = commentInputs[postId];

//     if (!commentText || !commentText.trim()) {
//       toast.error("Comment cannot be empty");
//       return;
//     }

//     if (!auth || !auth.accessToken) {
//       toast.error("Please log in to comment");
//       return;
//     }

//     try {
//       const response = await axiosPrivate.post(
//         "/api/forum/comments/create/",
//         {
//           post_id: postId,
//           content: commentText,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${auth.accessToken}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       await fetchComments(postId);

//       setCommentInputs((prev) => ({
//         ...prev,
//         [postId]: "",
//       }));

//       setPosts((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId
//             ? { ...post, comment_count: (post.comment_count || 0) + 1 }
//             : post
//         )
//       );
//       updatePostCommentData(postId);
//     } catch (error) {
//       console.error("Error adding comment:", error);
//       toast.error("Failed to add comment");
//     }
//   };

//   const deleteComment = async (postId, commentId) => {
//     try {
//       await axiosPrivate.delete(`/api/forum/comments/${commentId}/`);
//       await fetchComments(postId);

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
//     } catch (error) {
//       console.error("Error deleting comment:", error);
//       toast.error("Failed to delete comment");
//     }
//   };

//   return {
//     formatPostContent,
//     formatTimeAgo,
//     fetchComments,
//     toggleComments,
//     addComment,
//     deleteComment,
//     detectAndRenderContent,
//     extractHashtags: (text) => {
//       const hashtagRegex = /(#\w+)/g;
//       const hashtags = text.match(hashtagRegex) || [];
//       return hashtags.map((tag) => tag.slice(1));
//     },
//   };
// };

// export default PostUtils;

// import { useState } from "react";
// import { formatDistanceToNow } from "date-fns";
// import { toast } from "react-toastify";
// import axiosInstance from "../api/axios";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
// import GeneralHelpers from "../utils/general-helpers";
// import { useCommunityPostUtils } from "../context/CommunityPostUtilsContext";

// const PostUtils = ({
//   auth,
//   expandedPostComments,
//   setExpandedPostComments,
//   postComments,
//   setPostComments,
//   commentInputs,
//   setCommentInputs,
//   setPosts,
// }) => {
//   const axiosPrivate = useAxiosPrivate();
//   const context = useSidebarLatestNews() || {};
//   const { updateNewsData } = context;

//   const postContext = useCommunityPostUtils() || {};
//   const { updatePostCommentData } = postContext;

//   const detectAndRenderContent = (text) => {
//     const urlRegex = /(https?:\/\/[^\s]+)/g;
//     const mentionRegex = /(@\w+)/g;
//     const hashtagRegex = /#\w+(?=#|$|\s)/g;
//     const cashtagRegex = /\$[A-Za-z]+/g;

//     const extractTags = (text) => {
//       const hashtags = [];
//       const cashtags = [];

//       text.replace(hashtagRegex, (match) => {
//         hashtags.push(match.slice(1));
//         return match;
//       });

//       text.replace(cashtagRegex, (match) => {
//         cashtags.push(match.slice(1));
//         return match;
//       });

//       return {
//         hashtags: [...new Set(hashtags)],
//         cashtags: [...new Set(cashtags)],
//       };
//     };

//     const separateHashtags = (text) => {
//       return text.replace(/(#\w+)(?=#)/g, "$1 ");
//     };

//     const renderUrls = (part) => {
//       const urlMatches = part.match(urlRegex);
//       if (urlMatches) {
//         return urlMatches.map((url, index) => (
//           <a
//             key={index}
//             href={url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-600 hover:underline break-all"
//           >
//             {url}
//           </a>
//         ));
//       }
//       return part;
//     };

//     const tagClick = async (tag, type) => {
//       try {
//         const endpoint =
//           type === "hashtag"
//             ? `/api/forum/posts/?hashtag=${tag}`
//             : `/api/forum/posts/?cashtag=${tag}`;

//         const response = await axiosInstance.get(endpoint, {
//           headers: auth.accessToken
//             ? { Authorization: `Bearer ${auth.accessToken}` }
//             : {},
//         });

//         const postsWithImage = response.data.map((post) => ({
//           ...post,
//           post_image: post.post_image?.startsWith("http")
//             ? post.post_image
//             : post.post_image
//             ? GeneralHelpers.getImageUrl(post.post_image)
//             : null,
//         }));

//         setPosts(postsWithImage);
//         if (type === "hashtag") {
//           updateNewsData(tag);
//         } else {
//           updateNewsData(tag, "cashtag");
//         }
//       } catch (error) {
//         console.error(`Error fetching ${type} posts:`, error);
//         setPosts([]);
//         toast.error(`Failed to fetch posts for this ${type}`);
//       }
//     };

//     const lines = text.split(/\r?\n/);
//     const { hashtags, cashtags } = extractTags(text);

//     return {
//       renderedContent: lines.map((line, lineIndex) => {
//         const processedLine = separateHashtags(line);
//         const parts = processedLine.split(/(\s+)/);

//         const renderedParts = parts.map((part, index) => {
//           const urlResult = renderUrls(part);
//           if (urlResult !== part) return urlResult;

//           if (mentionRegex.test(part)) {
//             return (
//               <span
//                 key={`${lineIndex}-${index}`}
//                 className="text-green-600 font-bold"
//               >
//                 {part}
//               </span>
//             );
//           }

//           if (part.startsWith("#")) {
//             const hashtag = part.match(/#\w+/)?.[0];
//             if (hashtag) {
//               return (
//                 <span
//                   key={`${lineIndex}-${index}`}
//                   className="text-red-800 font-semibold bg-red-50 text-sm cursor-pointer hover:underline hover:bg-red-700 hover:text-white"
//                   onClick={() => tagClick(hashtag.slice(1), "hashtag")}
//                 >
//                   {hashtag}
//                 </span>
//               );
//             }
//           }

//           if (part.startsWith("$")) {
//             const cashtag = part.match(/\$[A-Za-z]+/)?.[0];
//             if (cashtag) {
//               return (
//                 <span
//                   key={`${lineIndex}-${index}`}
//                   className="bg-purple-50 text-blue-800 font-semibold text-sm cursor-pointer hover:underline hover:bg-blue-700 hover:text-white"
//                   onClick={() => tagClick(cashtag.slice(1), "cashtag")}
//                 >
//                   {cashtag}
//                 </span>
//               );
//             }
//           }

//           return part;
//         });

//         return (
//           <div key={lineIndex} className="break-words">
//             {renderedParts}
//           </div>
//         );
//       }),
//       hashtags,
//       cashtags,
//     };
//   };

//   const formatPostContent = (content, limit = 100) => {
//     const words = content.split(" ");
//     const limitedContent =
//       words.length > limit ? words.slice(0, limit).join(" ") + "..." : content;

//     const { renderedContent } = detectAndRenderContent(limitedContent);
//     return <div>{renderedContent}</div>;
//   };

//   const formatTimeAgo = (createdAt) => {
//     try {
//       return formatDistanceToNow(new Date(createdAt), { addSuffix: true });
//     } catch (error) {
//       console.error("Error formatting time:", error);
//       return createdAt;
//     }
//   };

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

//   const toggleComments = async (postId) => {
//     if (!expandedPostComments[postId]) {
//       await fetchComments(postId);
//     }

//     setExpandedPostComments((prev) => ({
//       ...prev,
//       [postId]: !prev[postId],
//     }));
//   };

//   const addComment = async (postId) => {
//     const commentText = commentInputs[postId];

//     if (!commentText || !commentText.trim()) {
//       toast.error("Comment cannot be empty");
//       return;
//     }

//     if (!auth || !auth.accessToken) {
//       toast.error("Please log in to comment");
//       return;
//     }

//     try {
//       const response = await axiosPrivate.post(
//         "/api/forum/comments/create/",
//         {
//           post_id: postId,
//           content: commentText,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${auth.accessToken}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       await fetchComments(postId);

//       setCommentInputs((prev) => ({
//         ...prev,
//         [postId]: "",
//       }));

//       setPosts((prevPosts) =>
//         prevPosts.map((post) =>
//           post.id === postId
//             ? { ...post, comment_count: (post.comment_count || 0) + 1 }
//             : post
//         )
//       );
//       updatePostCommentData(postId);
//     } catch (error) {
//       console.error("Error adding comment:", error);
//       toast.error("Failed to add comment");
//     }
//   };

//   const deleteComment = async (postId, commentId) => {
//     try {
//       await axiosPrivate.delete(`/api/forum/comments/${commentId}/`);
//       await fetchComments(postId);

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
//     } catch (error) {
//       console.error("Error deleting comment:", error);
//       toast.error("Failed to delete comment");
//     }
//   };

//   const fetchPostsByUsername = async (username) => {
//     try {
//       const response = await axiosInstance.get(
//         `/api/forum/posts/by-username/${username}/`,
//         {
//           headers: auth.accessToken
//             ? { Authorization: `Bearer ${auth.accessToken}` }
//             : {},
//         }
//       );
//       console.log(response);
//       // Check if response has data array
//       const postsData = response.data?.data || [];

//       if (!Array.isArray(postsData)) {
//         console.error("Received invalid data format:", response.data);
//         toast.error("Received invalid data format from server");
//         setPosts([]);
//         return;
//       }

//       const postsWithImage = postsData.map((post) => ({
//         ...post,
//         post_image: post.post_image?.startsWith("http")
//           ? post.post_image
//           : post.post_image
//           ? GeneralHelpers.getImageUrl(post.post_image)
//           : null,
//       }));

//       setPosts(postsWithImage);
//       updateNewsData(username, "user");

//       // Show success message using the message from API
//       if (response.data?.message) {
//         toast.success(response.data.message);
//       }
//     } catch (error) {
//       console.error("Error fetching user posts:", error);
//       setPosts([]);

//       if (error.response?.status === 404) {
//         toast.error(`No posts found for user ${username}`);
//       } else if (error.response?.status === 403) {
//         toast.error("You need to be logged in to view these posts");
//       } else {
//         toast.error(`Failed to fetch posts for ${username}`);
//       }
//     }
//   };

//   return {
//     formatPostContent,
//     formatTimeAgo,
//     fetchComments,
//     toggleComments,
//     addComment,
//     deleteComment,
//     detectAndRenderContent,
//     fetchPostsByUsername,
//     extractHashtags: (text) => {
//       const hashtagRegex = /(#\w+)/g;
//       const hashtags = text.match(hashtagRegex) || [];
//       return hashtags.map((tag) => tag.slice(1));
//     },
//   };
// };

// export default PostUtils;

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-toastify";
import axiosInstance from "../api/axios";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
import GeneralHelpers from "../utils/general-helpers";
import { useCommunityPostUtils } from "../context/CommunityPostUtilsContext";

const PostUtils = ({
  auth,
  expandedPostComments,
  setExpandedPostComments,
  postComments,
  setPostComments,
  commentInputs,
  setCommentInputs,
  setPosts,
}) => {
  const axiosPrivate = useAxiosPrivate();
  const context = useSidebarLatestNews() || {};
  const { updateNewsData } = context;

  const postContext = useCommunityPostUtils() || {};
  const { updatePostCommentData } = postContext;

  const formatImageUrl = (imageUrl) => {
    const baseUrl = "https://web-production-d96b.up.railway.app";

    // If no image URL, return null
    if (!imageUrl) return null;

    // Clean the URL by removing any duplicate base URLs
    let cleanUrl = imageUrl;

    // Remove any instances of the base URL (with or without https://)
    const baseUrlPatterns = [
      "https://web-production-d96b.up.railway.app",
      "http://web-production-d96b.up.railway.app",
      "web-production-d96b.up.railway.app",
    ];

    baseUrlPatterns.forEach((pattern) => {
      cleanUrl = cleanUrl.replace(new RegExp(pattern, "g"), "");
    });

    // Clean up any duplicate slashes and remove leading/trailing slashes
    cleanUrl = cleanUrl
      .replace(/\/+/g, "/") // Replace multiple slashes with single slash
      .replace(/^\/+|\/+$/g, ""); // Remove leading and trailing slashes

    // If the cleaned URL already starts with http(s), return it
    if (cleanUrl.startsWith("http")) {
      return cleanUrl;
    }

    // Otherwise, join it with the base URL
    return `${baseUrl}/${cleanUrl}`;
  };

  const detectAndRenderContent = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const mentionRegex = /(@\w+)/g;
    const hashtagRegex = /#\w+(?=#|$|\s)/g;
    const cashtagRegex = /\$[A-Za-z]+/g;

    const extractTags = (text) => {
      const hashtags = [];
      const cashtags = [];

      text.replace(hashtagRegex, (match) => {
        hashtags.push(match.slice(1));
        return match;
      });

      text.replace(cashtagRegex, (match) => {
        cashtags.push(match.slice(1));
        return match;
      });

      return {
        hashtags: [...new Set(hashtags)],
        cashtags: [...new Set(cashtags)],
      };
    };

    const separateHashtags = (text) => {
      return text.replace(/(#\w+)(?=#)/g, "$1 ");
    };

    const renderUrls = (part) => {
      const urlMatches = part.match(urlRegex);
      if (urlMatches) {
        return urlMatches.map((url, index) => (
          <a
            key={index}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline break-all"
          >
            {url}
          </a>
        ));
      }
      return part;
    };

    const tagClick = async (tag, type) => {
      try {
        const endpoint =
          type === "hashtag"
            ? `/api/forum/posts/?hashtag=${tag}`
            : `/api/forum/posts/?cashtag=${tag}`;

        const response = await axiosInstance.get(endpoint, {
          headers: auth.accessToken
            ? { Authorization: `Bearer ${auth.accessToken}` }
            : {},
        });

        const postsWithImage = response.data.map((post) => ({
          ...post,
          post_image: formatImageUrl(post.post_image),
        }));

        setPosts(postsWithImage);
        if (type === "hashtag") {
          updateNewsData(tag);
        } else {
          updateNewsData(tag, "cashtag");
        }
      } catch (error) {
        console.error(`Error fetching ${type} posts:`, error);
        setPosts([]);
        toast.error(`Failed to fetch posts for this ${type}`);
      }
    };

    const lines = text.split(/\r?\n/);
    const { hashtags, cashtags } = extractTags(text);

    return {
      renderedContent: lines.map((line, lineIndex) => {
        const processedLine = separateHashtags(line);
        const parts = processedLine.split(/(\s+)/);

        const renderedParts = parts.map((part, index) => {
          const urlResult = renderUrls(part);
          if (urlResult !== part) return urlResult;

          if (mentionRegex.test(part)) {
            return (
              <span
                key={`${lineIndex}-${index}`}
                className="text-green-600 font-bold"
              >
                {part}
              </span>
            );
          }

          if (part.startsWith("#")) {
            const hashtag = part.match(/#\w+/)?.[0];
            if (hashtag) {
              return (
                <span
                  key={`${lineIndex}-${index}`}
                  className="text-red-800 font-semibold bg-red-50 text-sm cursor-pointer hover:underline hover:bg-red-700 hover:text-white"
                  onClick={() => tagClick(hashtag.slice(1), "hashtag")}
                >
                  {hashtag}
                </span>
              );
            }
          }

          if (part.startsWith("$")) {
            const cashtag = part.match(/\$[A-Za-z]+/)?.[0];
            if (cashtag) {
              return (
                <span
                  key={`${lineIndex}-${index}`}
                  className="bg-purple-50 text-blue-800 font-semibold text-sm cursor-pointer hover:underline hover:bg-blue-700 hover:text-white"
                  onClick={() => tagClick(cashtag.slice(1), "cashtag")}
                >
                  {cashtag}
                </span>
              );
            }
          }

          return part;
        });

        return (
          <div key={lineIndex} className="break-words">
            {renderedParts}
          </div>
        );
      }),
      hashtags,
      cashtags,
    };
  };

  const formatPostContent = (content, limit = 100) => {
    const words = content.split(" ");
    const limitedContent =
      words.length > limit ? words.slice(0, limit).join(" ") + "..." : content;

    const { renderedContent } = detectAndRenderContent(limitedContent);
    return <div>{renderedContent}</div>;
  };

  const formatTimeAgo = (createdAt) => {
    try {
      return formatDistanceToNow(new Date(createdAt), { addSuffix: true });
    } catch (error) {
      console.error("Error formatting time:", error);
      return createdAt;
    }
  };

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

  const toggleComments = async (postId) => {
    if (!expandedPostComments[postId]) {
      await fetchComments(postId);
    }

    setExpandedPostComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };
  const addComment = async (postId) => {
    const commentText = commentInputs[postId];

    if (!commentText || !commentText.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    if (!auth || !auth.accessToken) {
      toast.error("Please log in to comment");
      return;
    }

    try {
      const response = await axiosPrivate.post(
        "/api/forum/comments/create/",
        {
          post_id: postId,
          content: commentText,
        },
        {
          headers: {
            Authorization: `Bearer ${auth.accessToken}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      await fetchComments(postId);

      setCommentInputs((prev) => ({
        ...prev,
        [postId]: "",
      }));

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId
            ? { ...post, comment_count: (post.comment_count || 0) + 1 }
            : post
        )
      );
      updatePostCommentData(postId);
    } catch (error) {
      console.error("Error adding comment:", error);
      toast.error("Failed to add comment");
    }
  };

  const deleteComment = async (postId, commentId) => {
    try {
      await axiosPrivate.delete(`/api/forum/comments/${commentId}/`);
      await fetchComments(postId);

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
    } catch (error) {
      console.error("Error deleting comment:", error);
      toast.error("Failed to delete comment");
    }
  };

  const fetchPostsByUsername = async (username) => {
    try {
      const response = await axiosInstance.get(
        `/api/forum/posts/by-username/${username}/`,
        {
          headers: auth.accessToken
            ? { Authorization: `Bearer ${auth.accessToken}` }
            : {},
        }
      );

      // Check if response has data array
      const postsData = response.data?.data || [];

      if (!Array.isArray(postsData)) {
        console.error("Received invalid data format:", response.data);
        toast.error("Received invalid data format from server");
        setPosts([]);
        return;
      }

      const postsWithImage = postsData.map((post) => ({
        ...post,
        post_image: formatImageUrl(post.post_image),
      }));

      setPosts(postsWithImage);
      updateNewsData(username, "user");

      // Show success message using the message from API
      if (response.data?.message) {
        toast.success(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching user posts:", error);
      setPosts([]);

      if (error.response?.status === 404) {
        toast.error(`No posts found for user ${username}`);
      } else if (error.response?.status === 403) {
        toast.error("You need to be logged in to view these posts");
      } else {
        toast.error(`Failed to fetch posts for ${username}`);
      }
    }
  };

  return {
    formatPostContent,
    formatTimeAgo,
    fetchComments,
    toggleComments,
    addComment,
    deleteComment,
    detectAndRenderContent,
    fetchPostsByUsername,
    formatImageUrl,
    extractHashtags: (text) => {
      const hashtagRegex = /(#\w+)/g;
      const hashtags = text.match(hashtagRegex) || [];
      return hashtags.map((tag) => tag.slice(1));
    },
  };
};

export default PostUtils;
