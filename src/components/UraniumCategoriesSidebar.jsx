// import React, { useState } from "react";
// import {
//   FaRegNewspaper,
//   FaDollarSign,
//   FaCalendarAlt,
//   FaGlobe,
// } from "react-icons/fa";
// import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
// import { CiShoppingTag } from "react-icons/ci";
// import { HiOutlineHashtag } from "react-icons/hi";

// const UraniumCategoriesSidebar = ({ onCategoryClick, setNewPost, newPost }) => {
//   const [selectedCategory, setSelectedCategory] = useState(null);

//   const categories = [
//     {
//       name: "Stock News",
//       hashtag: "#stocknews",
//       icon: <HiOutlineHashtag />,
//     },
//     {
//       name: "Uranium News",
//       hashtag: "#uraniumnews",
//       icon: <HiOutlineHashtag />,
//     },
//     {
//       name: "Press Release",
//       hashtag: "#pressrelease",
//       icon: <HiOutlineHashtag />,
//     },
//     {
//       name: "Uranium Spot Price",
//       hashtag: "#uraniumspotprice",
//       icon: <HiOutlineHashtag />,
//     },
//   ];

//   const handleCategoryClick = (category) => {
//     // Call the original onCategoryClick for filtering
//     onCategoryClick(category.hashtag.slice(1));

//     // Remove any existing hashtags from the categories
//     let updatedPost = newPost;
//     categories.forEach((cat) => {
//       updatedPost = updatedPost.replace(
//         new RegExp(cat.hashtag + "\\s*", "g"),
//         ""
//       );
//     });

//     // Trim any leading/trailing whitespace
//     updatedPost = updatedPost.trim();

//     // Add the new hashtag at the end
//     updatedPost += (updatedPost ? " " : "") + category.hashtag + " ";

//     // Update the post
//     setNewPost(updatedPost);

//     // Set the selected category
//     setSelectedCategory(category.hashtag);
//   };

//   return (
//     <aside className="w-62 h-full border-l border-gray-200 p-3 hidden xl:block lg:order-3 shadow-sm">
//       <h3 className="text-lg font-bold mb-4 text-black1/90">Categories</h3>
//       <div className="space-y-2">
//         {categories.map((category) => (
//           <button
//             key={category.hashtag}
//             onClick={() => handleCategoryClick(category)}
//             className={`w-full flex items-center px-2 py-1 text-left text-green2 rounded-md
//                        font-medium transition-colors duration-200
//                        ${
//                          selectedCategory === category.hashtag
//                            ? "bg-green/20"
//                            : "bg-green/5 hover:bg-green/20"
//                        }`}
//           >
//             <span className="mr-2 text-lg">{category.icon}</span>
//             {category.name}
//           </button>
//         ))}
//       </div>
//     </aside>
//   );
// };

// export default UraniumCategoriesSidebar;

import React, { useState, useEffect } from "react";
import { HiOutlineHashtag } from "react-icons/hi";
import { useAuth } from "../hooks/useAuth";
import { FORUM_CATEGORIES } from "../api/uraniumAPI";

const UraniumCategoriesSidebar = ({ onCategoryClick, setNewPost, newPost }) => {
  const { auth } = useAuth();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(FORUM_CATEGORIES, {
          headers: {
            Authorization: `Bearer ${auth.accessToken}`,
          },
        });

        if (!response.ok) throw new Error("Failed to fetch categories");

        const data = await response.json();
        setCategories(
          data.map((category) => ({
            name: category.category_name,
            hashtag: category.category_hashtag,
            id: category.id,
            icon: <HiOutlineHashtag />,
          }))
        );
      } catch (err) {
        setError(err.message);
      }
    };

    fetchCategories();
  }, []);

  const handleCategoryClick = (category) => {
    onCategoryClick(category.hashtag.slice(1));

    let updatedPost = newPost;
    categories.forEach((cat) => {
      updatedPost = updatedPost.replace(
        new RegExp(cat.hashtag + "\\s*", "g"),
        ""
      );
    });

    updatedPost = updatedPost.trim();
    updatedPost += (updatedPost ? " " : "") + category.hashtag + " ";
    setNewPost(updatedPost);
    setSelectedCategory(category.hashtag);
  };

  if (error) {
    return (
      <aside className="w-62 h-full border-l border-gray-200 p-3 hidden xl:block lg:order-3 shadow-sm">
        <p className="text-red-500">Error loading categories: {error}</p>
      </aside>
    );
  }

  return (
    <aside className="w-62 h-full border-l border-gray-200 p-3 hidden xl:block lg:order-3 shadow-sm">
      <h3 className="text-lg font-bold mb-4 text-black1/90">Categories</h3>
      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category)}
            className={`w-full flex items-center px-2 py-1 text-left text-green2 rounded-md
                      font-medium transition-colors duration-200
                      ${
                        selectedCategory === category.hashtag
                          ? "bg-green/20"
                          : "bg-green/5 hover:bg-green/20"
                      }`}
          >
            <span className="mr-2 text-lg">{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default UraniumCategoriesSidebar;
