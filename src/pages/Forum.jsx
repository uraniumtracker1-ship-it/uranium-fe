import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import ForumLeft from "../components/ForumLeft";
// import ForumRightScientists from "../components/CategoryForm";
import Navbar from "../components/Navbar";
import GeneralHelpers from "../utils/general-helpers";
import Loader from "../components/Loader";

import axiosInstance from "../api/axios";

const Forum = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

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
          lastPostTime: category.last_post_created_at ? GeneralHelpers.getTimeAgo(
            category.last_post_created_at
          ) : "--",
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
      <div className="bg-black1 px-6 md:px-20 text-white mt-20 sec-1">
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
