import React, { useState } from "react";
import axiosInstance from "../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useAuth } from "../hooks/useAuth";
import ForumComment from "./ForumComment";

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
  const [postVisibility, setPostVisibility] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [postComments, setPostComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleCommentInputClick = () => {
    setCommentInputVisibility(!commentInputVisibility);
  };

  const handleCommentListClick = async () => {
    setCommentListVisibility(!commentListVisibility);

    if (postComments.length === 0) {
      try {
        const responseFetchComments = await fetchComments(post.id);
        setPostComments(responseFetchComments || []);
      } catch (error) {
        toast.error("Failed to fetch comments");
      }
    }
  };

  const handleReadMoreClick = () => {
    setPostVisibility(!postVisibility);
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
        const newComment = {
          id: response.data.id,
          content: response.data.content,
          created_at: response.data.created_at,
          created_by_name: auth.user.name,
          user: {
            name: auth.user.name,
            avatar: auth.user.avatar || "default_avatar_url",
          },
        };

        setPostComments((prevComments) => [...prevComments, newComment]);
        setCommentListVisibility(true);
        setCommentText("");

        setPostsState((prevPosts) =>
          prevPosts.map((p) =>
            p.id === post.id
              ? {
                  ...p,
                  stats: {
                    ...p.stats,
                    comments: (p.stats.comments || 0) + 1,
                  },
                }
              : p
          )
        );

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

  return (
    <div
      className={`bg-zinc-800/30 rounded-md shadow-md p-4 ${
        !isLastPost ? "mb-4" : ""
      }`}
    >
      <div className="flex items-center mb-6">
        <img
          src={post.user.profileImage}
          alt="Profile"
          className="w-10 h-10 rounded-full mr-4 object-cover"
        />
        <div>
          <h2 className="font-medium text-white/95 mb-[2px]">
            {post.user.name}
          </h2>
          <p className="text-[13px] text-white/40 flex items-center space-x-1">
            <i className="ri-earth-fill"></i>
            <span>{post.user.visibility}</span>
            <span>•</span>
            <span>{post.user.timeAgo}</span>
          </p>
        </div>
      </div>

      <h1 className="text-white/95 mb-4 font-medium text-2xl">{post.title}</h1>

      <p
        className={`text-white/60 transition-all mb-2 px-1 ${
          postVisibility ? "" : "line-clamp-4"
        }`}
      >
        {post.content}
      </p>

      {hasMoreThan115Words(post.content) && (
        <button
          onClick={handleReadMoreClick}
          className="text-white/60 mb-2 px-5 text-sm w-full text-center"
        >
          {postVisibility ? "Hide" : "Read More"}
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

      <div className="flex justify-end text-sm text-white/60 mb-4 hover:underline cursor-pointer">
        <span onClick={handleCommentListClick}>
          {post.stats.comments} Comments
        </span>
      </div>

      <hr className="my-4 border-white/10" />

      <div className="flex gap-2">
        <button
          className="flex items-center text-white/40 font-normal hover:text-lime1 px-4 py-2 rounded"
          onClick={handleCommentInputClick}
        >
          <i className="ri-chat-3-line mr-2"></i> Comment
        </button>
      </div>

      {commentInputVisibility && (
        <div className="mt-4">
          {auth.user ? (
            <>
              <textarea
                rows="2"
                placeholder="Write a comment..."
                className="w-full p-2 rounded-sm bg-black1 text-white/80 focus:outline-none placeholder:text-white/40"
                value={commentText}
                onChange={(e) => handleCommentChange(e.target.value)}
              />
              <button
                onClick={handleAddComment}
                className="bg-lime1 hover:bg-lime2 text-black1 font-semibold py-1 px-3 mt-2"
                disabled={isLoading}
              >
                {isLoading ? "Adding..." : "Add Comment"}
              </button>
            </>
          ) : (
            <p className="text-red-500">Please log in to comment.</p>
          )}
        </div>
      )}

      <div className={`mt-4 ${commentListVisibility ? "" : "hidden"}`}>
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
