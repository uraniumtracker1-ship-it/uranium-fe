import React, { useState, useEffect } from "react";
import {
  RiAddLine,
  RiSendPlaneFill,
  RiImageAddLine,
  RiCloseLine,
  RiSearchLine,
} from "react-icons/ri";
import axiosInstance from "../api/axios";
import GeneralHelpers from "../utils/general-helpers";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

const CommunitySidebar = ({
  auth,
  navigate,
  postTitle,
  setPostTitle,
  newPost,
  setNewPost,
  postImage,
  setPostImage,
  sendPost,
  setPosts,
}) => {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [originalPosts, setOriginalPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Function to fetch all posts
  const fetchAllPosts = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/categories/${id}/posts/`);
      const postsWithImage = response.data.reverse().map((post) => ({
        ...post,
        post_image: post.post_image
          ? GeneralHelpers.getImageUrl(post.post_image)
          : null,
      }));
      setOriginalPosts(postsWithImage);
      setPosts(postsWithImage);
    } catch (error) {
      console.error("Error fetching posts:", error);
      toast.error("Failed to fetch posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchAllPosts();
    }
  }, [id]);

  const handleHashtagSearch = async (query) => {
    const cleanedQuery = query.replace(/^#/, "").trim();

    if (!cleanedQuery) {
      setPosts(originalPosts);
      setSearchQuery("");
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `/api/forum/posts/?hashtag=${cleanedQuery}`,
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
    } catch (error) {
      console.error("Error searching posts:", error);
      setPosts(originalPosts);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchQuery.trim() === "") {
        setPosts(originalPosts);
      } else {
        handleHashtagSearch(searchQuery);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, originalPosts]);

  const handleSearchQueryChange = (e) => {
    setSearchQuery(e.target.value);
  };
  return (
    <div className="w-full md:w-[450px] bg-gray-50 p-4 space-y-6 overflow-y-auto h-auto md:h-fit">
      {/* Hashtag Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search hashtags"
          value={searchQuery}
          onChange={handleSearchQueryChange}
          className="w-full p-2 pl-10 border rounded placeholder:text-sm"
        />
        <RiSearchLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        {loading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="loader border-2 border-gray-300 border-t-2 border-t-blue-500 rounded-full w-5 h-5 animate-spin"></div>
          </div>
        )}
      </div>

      {/* Post Creation Section */}
      {auth.user ? (
        <div className="bg-white p-4 rounded-lg">
          <h2 className="text-lg font-bold mb-4 flex items-center">
            Create Post
          </h2>
          <input
            type="text"
            placeholder="Post Title"
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            className="w-full p-2 mb-3 border rounded placeholder:text-sm"
          />
          <textarea
            placeholder="What's on your mind?"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            className="w-full p-2 h-32 border rounded mb-3 placeholder:text-sm"
          />
          <div className="flex items-center space-x-2">
            <label className="cursor-pointer">
              <input
                type="file"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
                  const maxSize = 5 * 1024 * 1024;

                  if (!allowedTypes.includes(file.type)) {
                    toast.error(
                      "Invalid file type. Please upload JPEG, PNG, or GIF."
                    );
                    return;
                  }
                  if (file.size > maxSize) {
                    toast.error("File is too large. Maximum size is 5MB.");
                    return;
                  }
                  setPostImage(file);
                }}
              />
              <div className="bg-gray-100 p-3 rounded">
                <RiImageAddLine />
              </div>
            </label>
            <button
              onClick={sendPost}
              className="flex-1 bg-green hover:bg-green2 text-white p-2 rounded flex items-center justify-center"
            >
              <RiSendPlaneFill className="mr-2" /> Post
            </button>
          </div>
          {postImage && (
            <div className="mt-3 relative">
              <img
                src={URL.createObjectURL(postImage)}
                alt="Preview"
                className="w-full h-32 object-cover rounded"
              />
              <button
                onClick={() => setPostImage(null)}
                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
              >
                <RiCloseLine />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center bg-white p-4 rounded-lg">
          <p className="mb-4">Please log in to create a post</p>
          <button
            onClick={() => navigate("/login")}
            className="bg-green text-white px-4 py-2 rounded"
          >
            Log In
          </button>
        </div>
      )}
    </div>
  );
};

export default CommunitySidebar;
