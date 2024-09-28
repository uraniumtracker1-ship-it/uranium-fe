import React, { useState } from "react";
import Footer from "../components/Footer";
import ForumLeft from "../components/ForumLeft";
// import ForumRightScientists from "../components/CategoryForm";
import ForumRightTags from "../components/ForumRightTags";
import Navbar from "../components/Navbar";
import CategoryForm from "../components/CategoryForm"; // Import the form component


const Forum = () => {


  const [categories, setCategories] = useState([
    {
      title: "Recent News",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 120,
      lastPostUser: "Ethan Blake",
      lastPostTime: "2 hours ago",
      categoryImage:
        "https://cdn.pixabay.com/photo/2014/05/21/22/28/old-newspaper-350376_960_720.jpg",
      userAvatar:
        "https://cdn.pixabay.com/photo/2016/11/23/00/57/adult-1851571_640.jpg",
    },
    {
      title: "New Uranium Projects",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 90,
      lastPostUser: "Ava Sullivan",
      lastPostTime: "8 hours ago",
      categoryImage:
        "https://cdn.pixabay.com/photo/2021/11/15/13/51/nuclear-power-plant-6798207_640.jpg",
      userAvatar:
        "https://cdn.pixabay.com/photo/2018/12/29/16/06/girl-3901714_640.jpg",
    },
    {
      title: "Geopolitical News",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 40,
      lastPostUser: "Liam Carter",
      lastPostTime: "10 hours ago",
      categoryImage:
        "https://media.gettyimages.com/id/2156553205/photo/an-illustration-is-depicting-china-us-relations-in-shanghai-china-on-june-11-2024.jpg?s=612x612&w=0&k=20&c=_WD_xvPc20lxHbXXnl5r_iD-gO7JkaJ-fKNjm6cs-yE=",
      userAvatar:
        "https://cdn.pixabay.com/photo/2023/06/29/01/09/portrait-8095464_640.jpg",
    },
    {
      title: "Uranium Price",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 98,
      lastPostUser: "Mason Brooks",
      lastPostTime: "14 hours ago",
      categoryImage:
        "https://cdn.pixabay.com/photo/2015/05/15/02/05/money-767778_640.jpg",
      userAvatar:
        "https://cdn.pixabay.com/photo/2024/06/13/05/31/men-8826710_640.jpg",
    },
    {
      title: "Nuclear Energy and Uranium Demand",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 98,
      lastPostUser: "Liam Carter",
      lastPostTime: "14 hours ago",
      categoryImage:
        "https://cdn.pixabay.com/photo/2017/10/29/14/30/power-plant-2899861_640.jpg",
      userAvatar:
        "https://cdn.pixabay.com/photo/2024/06/13/05/31/men-8826710_640.jpg",
    },
    {
      title: "Uranium exploration companies",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 98,
      lastPostUser: "Noah Reed",
      lastPostTime: "2 hours ago",
      categoryImage:
        "https://cdn.pixabay.com/photo/2021/03/29/12/16/stairs-6133971_640.jpg",
      userAvatar:
        "https://cdn.pixabay.com/photo/2024/06/13/05/31/men-8826710_640.jpg",
    },
    {
      title: "Uranium industry events",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 98,
      lastPostUser: "Noah Reed",
      lastPostTime: "2 hours ago",
      categoryImage:
        "https://cdn.pixabay.com/photo/2016/08/16/09/53/international-conference-1597531_960_720.jpg",
      userAvatar:
        "https://cdn.pixabay.com/photo/2024/06/13/05/31/men-8826710_640.jpg",
    },
    {
      title: "Kazakhstan",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 98,
      lastPostUser: "Noah Reed",
      lastPostTime: "2 hours ago",
      categoryImage:
        "https://plus.unsplash.com/premium_photo-1697730150003-26a1d469adb4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2F6YWtoc3RhbnxlbnwwfHwwfHx8MA%3D%3D",
      userAvatar:
        "https://cdn.pixabay.com/photo/2024/06/13/05/31/men-8826710_640.jpg",
    },
    {
      title: "Other",
      description:
        "A place to talk about anything related to uranium and more. Open to all general topics.",
      posts: 98,
      lastPostUser: "Noah Reed",
      lastPostTime: "2 hours ago",
      categoryImage:
        "https://cdn.pixabay.com/photo/2015/01/09/11/08/startup-594090_640.jpg",
      userAvatar:
        "https://cdn.pixabay.com/photo/2024/06/13/05/31/men-8826710_640.jpg",
    },
  ]);

  // Function to add a new category
  const handleAddCategory = (newCategory) => {
    setCategories([
      ...categories,
      {
        ...newCategory,
        posts: 0,
        lastPostUser: "New User",
        lastPostTime: "Just now",
        categoryImage:
          "https://cdn.pixabay.com/photo/2015/01/09/11/08/startup-594090_640.jpg",
        userAvatar:
          "https://cdn.pixabay.com/photo/2024/06/13/05/31/men-8826710_640.jpg",
      },
    ]);
  };

  return (
    <div>
      <Navbar />
      <div className="bg-black1 px-6 md:px-20 text-white mt-20 sec-1">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8">
          {/* CategoryForm for small screens */}
          <div className="md:hidden mb-6">
            <CategoryForm onAddCategory={handleAddCategory} />
          </div>

          {/* Left Section */}
          <div className="md:col-span-2">
            <ForumLeft categories={categories} />
          </div>

          {/* Right Section */}
          <div className="relative right-section">
            <div
              className="sticky top-[6.5rem] space-y-6"
              style={{ maxHeight: "calc(100vh - 6.5rem)", overflowY: "auto" }}
            >
              <div className="mb-[6.9rem] ">
                {/* CategoryForm for medium and large screens */}
                <div className="hidden md:block">
                  <CategoryForm onAddCategory={handleAddCategory} />
                </div>
                <ForumRightTags />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Forum;
