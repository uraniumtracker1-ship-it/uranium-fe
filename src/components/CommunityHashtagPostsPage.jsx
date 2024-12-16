import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import axiosInstance from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import PostList from "../components/PostList2";
import CommunitySidebar from "../components/CommunitySidebar2";
import ImageModal from "../components/CommunityPostImangeModal";
import GeneralHelpers from "../utils/general-helpers";
import PostUtils from "../components/CommunityPostUtils";

const HashtagPostsPage = () => {
  const { hashtag } = useParams();
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [postTitle, setPostTitle] = useState("");
  const [postImage, setPostImage] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  // Create an instance of PostUtils methods
  const { detectAndRenderContent } = PostUtils({
    auth,
    expandedPostComments: {},
    setExpandedPostComments: () => {},
    postComments: {},
    setPostComments: () => {},
    commentInputs: {},
    setCommentInputs: () => {},
    setPosts: () => {},
  });

  //Fetch posts by hashtag
  async function fetchHashtagPosts() {
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `/api/forum/posts/?hashtag=${hashtag}`,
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

      // Optional: Log number of posts found
      console.log(`Found ${postsWithImage.length} posts for #${hashtag}`);
    } catch (error) {
      console.error("Error fetching hashtag posts:", error);
      // Ensure you're setting posts to an empty array on error
      setPosts([]);
      alert("Failed to fetch posts for this hashtag");
    } finally {
      setLoading(false);
    }
  }
  // Send post with hashtag context
  async function sendPost() {
    // Validation checks
    if (!postTitle.trim() || !newPost.trim()) {
      alert("Please enter a title and content for your post");
      return;
    }

    if (!auth.user || !auth.accessToken) {
      alert("Please log in to create a post");
      return;
    }

    // Extract hashtags from the post content
    const { hashtags } = detectAndRenderContent(newPost);

    // Prepare form data
    const formData = new FormData();
    formData.append("post_title", postTitle);
    formData.append("post_content", newPost);
    formData.append("author_name", auth.user.name || "Anonymous");
    formData.append("hashtags", JSON.stringify(hashtags));

    // Attach the image if available
    if (postImage) {
      formData.append("post_image", postImage);
    }

    try {
      const response = await axiosInstance.post("/api/forum/posts/", formData, {
        headers: {
          Authorization: `Bearer ${auth.accessToken}`,
          "Content-Type": "multipart/form-data",
        },
      });

      // Handle the response
      const newPostWithImage = {
        ...response.data,
        post_image: response.data.post_image
          ? GeneralHelpers.getImageUrl(response.data.post_image)
          : null,
      };

      // Update the posts state and reset the form
      setPosts((prev) => [newPostWithImage, ...prev]); // Add new post to the top
      setPostTitle("");
      setNewPost("");
      setPostImage(null);
    } catch (error) {
      console.error("Error creating post:", error);

      if (error.response?.status === 401) {
        alert("Session expired. Please log in again.");
        logout();
        navigate("/login");
      } else {
        alert("Failed to create post. Please try again.");
      }
    }
  }

  // Like post functionality
  async function likePost(postId) {
    try {
      const response = await axiosInstance.post(
        `/api/forum/posts/${postId}/like/`,
        null,
        {
          headers: {
            Authorization: `Bearer ${auth.accessToken}`,
          },
        }
      );
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId
            ? { ...post, likes_count: response.data.likes_count }
            : post
        )
      );
    } catch (error) {
      console.error("Error liking post:", error);
      alert("Failed to like the post. Please try again.");
    }
  }

  // Delete post functionality
  async function deletePost(postId) {
    if (!auth.user || !auth.accessToken) {
      alert("Please log in to delete a post");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      await axiosInstance.delete(`/api/forum/posts/${postId}/`, {
        headers: {
          Authorization: `Bearer ${auth.accessToken}`,
        },
      });

      setPosts((prev) => prev.filter((post) => post.id !== postId));
      alert("Post deleted successfully.");
    } catch (error) {
      console.error("Error deleting post:", error);

      if (error.response?.status === 401) {
        alert("Session expired. Please log in again.");
        logout();
        navigate("/login");
      } else {
        alert("Failed to delete the post. Please try again.");
      }
    }
  }

  // Modal image handling
  const openModal = (imageUrl) => {
    setSelectedImage(imageUrl);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage("");
  };

  // Fetch posts when component mounts or hashtag changes
  useEffect(() => {
    if (hashtag) {
      fetchHashtagPosts();
    }
  }, [hashtag]);

  if (loading) return <Loader />;

  return (
    <div>
      <Navbar />
      <div className="px-4 mt-[100px] flex flex-col lg:flex-row mb-20">
        {/* Sidebar */}
        <div className="lg:w-[450px] w-full overflow-y-auto h-auto lg:h-screen">
          <CommunitySidebar
            auth={auth}
            navigate={navigate}
            postTitle={postTitle}
            setPostTitle={setPostTitle}
            newPost={newPost}
            setNewPost={setNewPost}
            postImage={postImage}
            setPostImage={setPostImage}
            sendPost={sendPost}
            setPosts={setPosts}
          />
        </div>

        {/* Post List */}
        <div className="flex-1 lg:ml-6 lg:mt-0 overflow-y-auto h-auto lg:h-screen mb-5 bg-gray-50 p-5">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Posts with #{hashtag}
            </h2>
            {posts.length === 0 && (
              <p className="text-gray-500 mt-2">
                No posts found for this hashtag.
              </p>
            )}
          </div>
          <PostList
            posts={posts}
            setPosts={setPosts}
            auth={auth}
            deletePost={deletePost}
            likePost={likePost}
            openModal={openModal}
            hashtag={hashtag} // Add this line
          />
        </div>
      </div>

      <ImageModal
        isModalOpen={isModalOpen}
        selectedImage={selectedImage}
        closeModal={closeModal}
      />
    </div>
  );
};

export default HashtagPostsPage;
