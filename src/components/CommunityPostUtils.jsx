import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-toastify";
import axiosInstance from "../api/axios";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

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

  // Content detection and rendering
  const detectAndRenderContent = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const mentionRegex = /(@\w+)/g;
    const hashtagRegex = /(#\w+)/g;
    const dollarWordRegex = /(\$\w+)/g;

    // const getRandomColor = () => {
    //   return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    // };
    const getRandomColor = () => {
      // Generate a random integer between 0 and 128 (darker spectrum)
      const randomChannel = () => Math.floor(Math.random() * 128);

      // Construct the RGB color
      const r = randomChannel();
      const g = randomChannel();
      const b = randomChannel();

      return `rgb(${r}, ${g}, ${b})`;
    };

    // Function to check and render URLs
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

    // Split the text by newlines first to preserve line breaks
    const lines = text.split(/\r?\n/);

    return lines.map((line, lineIndex) => {
      const parts = line.split(/(\s+)/);

      const renderedParts = parts.map((part, index) => {
        // Check for URLs first (improved URL detection)
        const urlResult = renderUrls(part);
        if (urlResult !== part) return urlResult;

        // Check for mentions
        if (mentionRegex.test(part)) {
          const randomColor = getRandomColor();
          return (
            <span
              key={`${lineIndex}-${index}`}
              style={{ color: randomColor, fontWeight: "bold" }}
            >
              {part}
            </span>
          );
        }

        // Check for hashtags
        if (hashtagRegex.test(part)) {
          return (
            <span
              key={`${lineIndex}-${index}`}
              className="text-green-600 font-semibold"
            >
              {part}
            </span>
          );
        }

        // Check for $ words
        if (dollarWordRegex.test(part)) {
          return (
            <span
              key={`${lineIndex}-${index}`}
              className="text-purple-600 font-bold"
            >
              {part}
            </span>
          );
        }

        // Return plain text for other parts
        return part;
      });

      // Wrap each line in a div to preserve linebreaks
      return (
        <div key={lineIndex} className="break-words">
          {renderedParts}
        </div>
      );
    });
  };

  // Format post content
  const formatPostContent = (content, limit = 100) => {
    const words = content.split(" ");
    const limitedContent =
      words.length > limit ? words.slice(0, limit).join(" ") + "..." : content;

    return <div>{detectAndRenderContent(limitedContent)}</div>;
  };

  // Format time ago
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
    } catch (error) {
      console.error("Error deleting comment:", error);
      toast.error("Failed to delete comment");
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
  };
};

export default PostUtils;
