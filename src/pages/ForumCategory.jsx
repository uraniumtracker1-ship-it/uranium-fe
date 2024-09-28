import Navbar from "../components/Navbar";
import CateogryCreatePost from "../components/CateogryCreatePostCateogryCreatePost";
import CategoryPost from "../components/CategoryPost";
import CategoryMemberTagSection from "../components/CategoryMemberTagSection";
import Footer from "../components/Footer";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import GeneralHelpers from "../utils/general-helpers";
import { useLoader } from "../hooks/useLoader";

const ForumCategory = () => {
  const { id } = useParams();
  const axiosPrivate = useAxiosPrivate();
  const { setLoading } = useLoader();
  const [categoryPosts, setCategoryPosts] = useState([]);

  console.log("id ", id);

  async function fetchCategoryPosts(id) {
    const response = await axiosPrivate.get(`/categories/${id}/posts/`);
    console.log("response ", response.data);
    setCategoryPosts(response.data);
  }

  useEffect(() => {
    try {
      setLoading(true);
      fetchCategoryPosts(id);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const posts = categoryPosts.map((post) => {
    return {
      id: post.id,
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
      image: post.post_image
        ? GeneralHelpers.getImageUrl(post.post_image)
        : GeneralHelpers.getPostPlaceHolderUrl(),
      stats: {
        likes: post.likes_count,
        comments: post.comment_count,
        shares: post.shares_count,
      },
    };
  });


  return (
    <div>
      <Navbar />
      <div className="bg-black1 min-h-screen mt-[84px] sec-1">
        <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-6">
          {/**Left side */}
          <div className="flex-1 space-y-6 md:mb-24 mt-5">
            {/*original post section */}
            <CateogryCreatePost />
            <CategoryPost categoryPosts={posts} />
          </div>
          {/*right side part */}
          <div className=" md:w-1/4 w-full  space-y-6 md:sticky top-[84px] max-h-screen overflow-y-auto right-sidebar pb-12">
            <CategoryMemberTagSection />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ForumCategory;
