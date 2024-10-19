import Navbar from "../components/Navbar";
import CateogryCreatePost from "../components/CateogryCreatePost";
import ForumPostList from "../components/ForumPostList";
import Footer from "../components/Footer";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import GeneralHelpers from "../utils/general-helpers";
import Loader from "../components/Loader";
import axiosInstance from "../api/axios";
import { useAuth } from "../hooks/useAuth";

const ForumCategory = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [categoryPosts, setCategoryPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // Search query state
  const { auth } = useAuth();

  // Fetch posts when the component mounts
  async function fetchCategoryPosts(postId) {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/categories/${postId}/posts/`);
      setCategoryPosts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategoryPosts(id);
  }, [id]);

  // Filter posts based on search query (matching post_title)
  const filteredPosts = categoryPosts.filter((post) =>
    post.post_title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const posts = filteredPosts.map((post) => ({
    id: post.id,
    title: post.post_title,
    user: {
      name: post.author_name,
      profileImage: post.profile_image
        ? GeneralHelpers.getImageUrl(post.profile_image)
        : GeneralHelpers.getAvatarPlaceholderUrl(),
      username: post.username,
      timeAgo: GeneralHelpers.getTimeAgo(post.created_at),
      visibility: post.visibility,
    },
    content: post.post_content,
    image: post.post_image ? GeneralHelpers.getImageUrl(post.post_image) : "",
    stats: {
      likes: post.likes_count,
      comments: post.comment_count,
      shares: post.shares_count,
    },
  }));

  const handleSearchChange = (e) => setSearchQuery(e.target.value); // Update search query

  if (loading) return <Loader />;

  return (
    <div>
      <Navbar />
      <div className="bg-black1 min-h-screen mt-[84px] sec-1">
        {/* Search bar */}
        <div className="px-6 md:px-20 flex justify-start pt-8">
          <input
            type="text"
            className="p-2 rounded-sm w-full max-w-lg bg-zinc-800/20 text-sm text-white/90 placeholder:text-white/30"
            placeholder="Search posts by title..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        <div className="flex flex-col md:flex-row px-6 md:px-20 mt-1 space-y-6 md:space-y-0 md:space-x-6">
          {/** Left side */}
          <div className="flex-1 space-y-6 md:mb-24 mt-5">
            {posts.length > 0 ? (
              <ForumPostList categoryPosts={posts} />
            ) : (
              <div className="text-center text-white">No results found</div>
            )}
          </div>
          {/** Right side (if needed for additional components) */}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ForumCategory;
