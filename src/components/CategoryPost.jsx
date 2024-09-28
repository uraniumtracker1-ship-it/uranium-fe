import React, { useEffect, useState } from "react";
import axiosInstance, { axiosPrivate } from "../api/axios";

// Fake user data for the commenter
const fakeUser = {
  name: "John Doe",
  avatar:
    "https://cdn.pixabay.com/photo/2023/01/28/20/23/ai-generated-7751688_640.jpg",
};

// Function to get relative time (e.g., "2 min ago", "1 hour ago")
const getRelativeTime = (timestamp) => {
  const now = new Date();
  const diffInSeconds = Math.floor((now - timestamp) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds} sec ago`;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
};

// Array of posts
const posts = [
  {
    id: 1,
    user: {
      name: "Ethan Blake",
      profileImage:
        "https://cdn.pixabay.com/photo/2016/11/23/00/57/adult-1851571_640.jpg",
      username: "@ethanblake",
      timeAgo: "2 hours ago",
      visibility: "Public",
    },
    content:
      "Dhaka is wonderful no matter what! Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis officia maxime voluptatibus perspiciatis vitae aliquam voluptatum at, minima deleniti nobis.",
    image: "https://cdn.pixabay.com/photo/2022/12/31/14/32/cat-7688749_640.jpg",
    stats: {
      likes: 20,
      comments: 12,
      shares: 5,
    },
    comments: [], // Array to store comments for each post
  },
  {
    id: 2,
    user: {
      name: "Michelle Jones",
      profileImage:
        "https://cdn.pixabay.com/photo/2022/10/24/17/22/girl-7543957_640.jpg",
      username: "@michellejones",
      timeAgo: "2 minutes ago",
      visibility: "Public",
    },
    content:
      "Dhaka is wonderful no matter what! Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: null, // No image for this post
    stats: {
      likes: 20,
      comments: 9,
      shares: 5,
    },
    comments: [], // Empty comments initially
  },
];

const CategoryPost = ({ categoryPosts }) => {
  console.log("categoryPosts -------", categoryPosts);

  const [commentVisibility, setCommentVisibility] = useState({});
  const [postsState, setPostsState] = useState([]);
  const [commentText, setCommentText] = useState({}); // Store individual comment text for each post

  useEffect(() => {
    setPostsState(categoryPosts);
  }, [categoryPosts]);

  // Toggle comment box visibility for a specific post
  const handleCommentClick = (postId) => {
    setCommentVisibility((prevVisibility) => ({
      ...prevVisibility,
      [postId]: !prevVisibility[postId],
    }));
  };

  // Handle comment text change
  const handleCommentChange = (postId, text) => {
    setCommentText((prevComments) => ({
      ...prevComments,
      [postId]: text,
    }));
  };

  async function addComment(postId) {
    try {
      const response = await axiosPrivate.post("api/forum/comments/", {
        post_id: postId,
        post: postId,
        content: commentText[postId],
      });
      return response;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async function deleteComment(commentIndex) {
    try {
      const response = await axiosInstance.delete(
        `api/forum/comments/${commentIndex}/`
      );
      return response;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  // Handle adding a new comment
  const handleAddComment = async (postId) => {
    if (commentText[postId]) {
      setPostsState((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId
            ? {
                ...post,
                comments: [
                  ...(post.comments || []),
                  {
                    user: fakeUser,
                    text: commentText[postId],
                    time: getRelativeTime(new Date()), // Use relative time for comment timestamp
                    timestamp: new Date(),
                  },
                ],
              }
            : post
        )
      );

      const response = await addComment(postId);

      console.log("addComment response ", response);

      // Clear the input field after adding a comment
      setCommentText((prevComments) => ({
        ...prevComments,
        [postId]: "",
      }));
    }
  };

  // Handle deleting a comment
  const handleDeleteComment = async (postId, commentIndex) => {
    setPostsState((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.filter(
                (_, index) => index !== commentIndex
              ),
            }
          : post
      )
    );

    await deleteComment(commentIndex);
  };

  return (
    <div>
      {postsState.map((post, index) => (
        <div
          key={post.id}
          className={`bg-zinc-800/30 rounded-md shadow-md p-4 ${
            index < postsState.length - 1 ? "mb-4" : ""
          }`}
        >
          {/* User Profile and Post Header */}
          <div className="flex items-center mb-6">
            <img
              src={post.user.profileImage}
              alt="Profile"
              className="w-10 h-10 rounded-full mr-4 object-cover"
            />
            <div>
              <h2 className="font-medium frank text-white/95 mb-[2px]">
                {post.user.name}
              </h2>
              <p className="text-[13px] text-white/40 font-normal flex items-center space-x-1">
                <i className="ri-earth-fill"></i>
                <span>{post.user.visibility}</span>
                <span>•</span>
                <span>{post.user.timeAgo}</span>
              </p>
            </div>
          </div>

          {/* Post Content */}
          <p className="text-white/60 lato font-normal mb-6 px-1">
            {post.content}
          </p>

          {/* Post Image */}
          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="w-full rounded-lg mb-4 object-cover"
              style={{ height: "300px" }}
            />
          )}

          {/* Comments and Share Section */}
          <div className="flex items-center justify-between text-sm text-white/60 mb-4">
            <div className="flex gap-2">
              <span>❤️ {post.stats.likes}</span>
            </div>
            <div className="flex gap-3 font-normal text-white/50 items-center">
              <span>{post.stats.comments} Comments</span>
              <span className="mx-2">•</span>
              <span>{post.stats.shares} Share</span>
            </div>
          </div>

          {/* Divider */}
          <hr className="my-4 border-white/10" />

          {/* Like, Comment, and Share Buttons */}
          <div className="flex gap-2">
            <button className="flex items-center text-white/40 font-normal hover:text-lime1 pr-2 py-2 rounded">
              <i className="ri-thumb-up-line mr-2"></i> Like
            </button>
            <button
              className="flex items-center text-white/40 font-normal hover:text-lime1 px-4 py-2 rounded"
              onClick={() => handleCommentClick(post.id)}
            >
              <i className="ri-chat-3-line mr-2"></i> Comment
            </button>
            <button className="flex items-center text-white/40 font-normal hover:text-lime1 px-4 py-2 rounded">
              <i className="ri-share-forward-line mr-2"></i> Share
            </button>
          </div>

          {/* Comment Input Box */}
          {commentVisibility[post.id] && (
            <div className="mt-4">
              <textarea
                rows="2"
                placeholder="Write a comment..."
                className="w-full p-2 rounded-sm bg-black1 text-white focus:outline-none focus:ring-1 focus:ring-gray-500/40 placeholder-white/20"
                value={commentText[post.id] || ""}
                onChange={(e) => handleCommentChange(post.id, e.target.value)}
              ></textarea>

              <button
                className="mt-2 px-2 py-1 bg-lime1 text-black  hover:bg-lime2"
                onClick={() => handleAddComment(post.id)}
              >
                Post Comment
              </button>

              {/* Display Comments */}

              <div className="mt-4 space-y-3">
                {post.comments &&
                  post.comments.map((comment, commentIndex) => (
                    <div
                      key={commentIndex}
                      className="bg-black1 p-3 rounded-md shadow-md"
                    >
                      <div className="flex items-start">
                        <img
                          src={comment.user.avatar}
                          alt="User Avatar"
                          className="w-8 h-8 rounded-full mr-3 object-cover"
                        />
                        <div className="text-white">
                          <div className="flex items-center mb-1">
                            <h3 className="font-semibold text-base text-white/95 mr-2">
                              {comment.user.name}
                            </h3>
                            <span className="text-xs text-white/50">
                              {getRelativeTime(comment.timestamp)}
                            </span>
                          </div>
                          <p className="text-white/70 mb-2">{comment.text}</p>
                        </div>
                        <button
                          className="ml-auto text-white/40 hover:text-red-400"
                          onClick={() =>
                            handleDeleteComment(post.id, commentIndex)
                          }
                        >
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CategoryPost;
