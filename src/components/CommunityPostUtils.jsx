import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-toastify";
import axiosInstance from "../api/axios";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import PostList from "./PostList2";
import CommunitySidebarLatestNews from "./CommunitySidebarLatestNews";
import { useSidebarLatestNews } from "../context/SidebarLatestNewsContext";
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
  const { updateNewsData } = useSidebarLatestNews();

  // Content detection and rendering
  const detectAndRenderContent = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const mentionRegex = /(@\w+)/g;
    const hashtagRegex = /(#\w+)/g;
    const dollarWordRegex = /(\$\w+)/g;

    // Extract hashtags
    const extractHashtags = (text) => {
      const hashtagRegex = /(?:^|\s)#(\w+)/g;
      const hashtags = [];
      let match;

      while ((match = hashtagRegex.exec(text)) !== null) {
        hashtags.push(match[1]);
      }
      return [...new Set(hashtags)];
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

    const hashtagClick = async (hashtag) => {
      let resultHT = hashtag.replace("#", "");

      try {
        const response = await axiosInstance.get(
          `/api/forum/posts/?hashtag=${resultHT}`,
          {
            headers: auth.accessToken
              ? { Authorization: `Bearer ${auth.accessToken}` }
              : {},
          }
        );

        const postsWithImage = response.data.map((post) => ({
          ...post,
          post_image: post.post_image
            ? GeneralHelpers.getImageUrl(post.post_image)
            : null,
        }));

        setPosts(postsWithImage);
        updateNewsData(resultHT);

        // Optional: Log number of posts found
        console.log(`Found ${postsWithImage.length} posts for #${hashtag}`);
      } catch (error) {
        console.error("Error fetching hashtag posts:", error);
        // Ensure you're setting posts to an empty array on error
        setPosts([]);
        alert("Failed to fetch posts for this hashtag");
      }

      return (
        <>
          <PostList
            posts={posts}
            setPosts={setPosts}
            auth={auth}
            deletePost={deletePost}
            likePost={likePost}
            openModal={openModal}
            hashtag={hashtag} // Add this line
          />

          <CommunitySidebarLatestNews />
        </>
      );
    };

    return {
      renderedContent: lines.map((line, lineIndex) => {
        const parts = line.split(/(\s+)/);

        const renderedParts = parts.map((part, index) => {
          const urlResult = renderUrls(part);
          if (urlResult !== part) return urlResult;

          // Check for mentions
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

          // Check for hashtags
          if (hashtagRegex.test(part)) {
            return (
              <span
                key={`${lineIndex}-${index}`}
                className="text-red-800 font-semibold bg-red-50 text-sm cursor-pointer hover:underline hover:bg-red-700 hover:text-white"
                onClick={() => hashtagClick(part)}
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
                className="bg-pink-50 text-pink-800"
              >
                {part}
              </span>
            );
          }

          return part;
        });

        return (
          <div key={lineIndex} className="break-words">
            {renderedParts}
          </div>
        );
      }),
      hashtags: extractHashtags(text),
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

  return {
    formatPostContent,
    formatTimeAgo,
    fetchComments,
    toggleComments,
    addComment,
    deleteComment,
    detectAndRenderContent,
    extractHashtags: (text) => {
      const hashtagRegex = /(#\w+)/g;
      const hashtags = text.match(hashtagRegex) || [];
      return hashtags.map((tag) => tag.slice(1));
    },
  };
};

export default PostUtils;
