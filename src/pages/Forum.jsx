import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import ForumLeft from "../components/ForumLeft";
// import ForumRightScientists from "../components/CategoryForm";
import Navbar from "../components/Navbar";
import GeneralHelpers from "../utils/general-helpers";
import Loader from "../components/Loader";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import axiosInstance from "../api/axios";

const Forum = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const timeAgoFormat = (dateString) => {
    const now = new Date();
    const pastDate = new Date(dateString);
    const diffInMs = now - pastDate; // Difference in milliseconds

    const seconds = Math.floor(diffInMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (years > 0) return `${years} year${years > 1 ? "s" : ""} ago`;
    if (months > 0) return `${months} month${months > 1 ? "s" : ""} ago`;
    if (weeks > 0) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
    if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    return `${seconds} second${seconds > 1 ? "s" : ""} ago`;
  };

  async function getCategories() {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/api/forum/categories/");
      setCategories([]);

      console.log("response.data --", response.data);
      response.data.forEach((category) => {
        const categoryData = {
          id: category.id,
          title: category.category_name,
          description: category.category_desc,
          posts: category.total_posts,
          lastPostUser: category.last_post_author,
          // lastPostTime: category.last_post_created_at ? GeneralHelpers.getTimeAgo(
          //   category.last_post_created_at
          // ) : "--",
          lastPostTime: category.last_post_created_at
            ? timeAgoFormat(category.last_post_created_at)
            : "--",

          categoryImage: GeneralHelpers.getImageUrl(category.category_image),
          userAvatar: category.user_avatar
            ? GeneralHelpers.getImageUrl(category.user_avatar)
            : GeneralHelpers.getAvatarPlaceholderUrl(),
        };

        console.log("categoryData ", categoryData);

        setCategories((prevCategories) => [...prevCategories, categoryData]);
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCategories();
  }, []);

  if (loading) {
    <Loader />;
  }

  return (
    <div>
      <Navbar />
      <UraniumLiveSpotPrice />
      <div className=" px-6 md:px-20  sec-1">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8">
          {/* Left Section */}
          <div className="md:col-span-3">
            <ForumLeft categories={categories} />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Forum;
