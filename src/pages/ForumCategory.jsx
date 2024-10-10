import Navbar from "../components/Navbar";
import CateogryCreatePost from "../components/CateogryCreatePost";
// import CategoryPost from "../components/CategoryPost";
import ForumPostList from "../components/ForumPostList"; // Update this import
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
  const { auth } = useAuth();

  console.log("id ", id);

  async function fetchCategoryPosts(postId) {
    setLoading(false);
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/categories/${postId}/posts/`);
      console.log("response ", response.data);
      setCategoryPosts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategoryPosts(id);
  }, []);

  const posts = categoryPosts.map((post) => {
    return {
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
    };
  });

  if (loading) {
    <Loader />;
  }

  return (
    <div>
      <Navbar />
      <div className="bg-black1 min-h-screen mt-[84px] sec-1">
        <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-6">
          {/**Left side */}
          <div className="flex-1 space-y-6 md:mb-24 mt-5">
            {/*original post section */}
            {/* {auth.user && (
              <CateogryCreatePost
                id={id}
                fetchCategoryPosts={fetchCategoryPosts}
              />
            )} */}
            <ForumPostList categoryPosts={posts} /> {/* Update this line */}
          </div>
          {/*right side part */}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ForumCategory;
