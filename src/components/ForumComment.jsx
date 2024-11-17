import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { toast } from "react-toastify";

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

const ForumComment = ({ comment, postId, setPostComments, setPostsState }) => {
  const { auth } = useAuth();
  const axiosPrivate = useAxiosPrivate();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteComment = async () => {
    if (!auth.user) {
      toast.error("Please login to delete comments");
      return;
    }

    const toastId = toast.loading("Deleting comment...");
    setIsDeleting(true);

    try {
      await axiosPrivate.delete(`/api/forum/comments/${comment.id}/`);

      setPostComments((prevComments) =>
        prevComments.filter((c) => c.id !== comment.id)
      );

      setPostsState((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId
            ? {
                ...post,
                stats: {
                  ...post.stats,
                  comments: Math.max((post.stats.comments || 0) - 1, 0),
                },
              }
            : post
        )
      );

      toast.update(toastId, {
        render: "Comment deleted successfully",
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });
    } catch (error) {
      console.error(error);
      toast.update(toastId, {
        render: "Failed to delete comment",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-col mb-4 p-4 rounded-sm bg-green/10">
      <div className="flex justify-between items-center mb-2">
        <span className="text-lightgray font-semibold">
          {comment.created_by_name || "Anonymous"}
        </span>
        <div className="flex items-center">
          <span className="text-xs text-lightgray mr-2">
            {getRelativeTime(comment.created_at)}
          </span>
          {auth.user && auth.user.name === comment.created_by_name && (
            <button
              onClick={handleDeleteComment}
              disabled={isDeleting}
              className="text-red-600 hover:text-red-600 text-sm"
            >
              {isDeleting ? (
                "Deleting..."
              ) : (
                <i className="ri-delete-bin-line"></i>
              )}
            </button>
          )}
        </div>
      </div>
      <p className="text-lightgray">{comment.content}</p>
    </div>
  );
};

export default ForumComment;
