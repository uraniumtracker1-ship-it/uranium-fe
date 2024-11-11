import React from "react";

const uraniumPosts = [
  {
    id: 1,
    category: "EXCELSIOR PROSPERITY SUBSTACK",
    title: "Commodity Global Expo - Gold, Silver, Copper, and Uranium",
    author: "Excelsior Prosperity w/ Shad Marquitz (10/29/2024)",
    readTime: "11 MIN READ",
    date: "OCT 30",
    image:
      "https://dfstudio-d420.kxcdn.com/wordpress/wp-content/uploads/2019/06/digital_camera_photo-1080x675.jpg", // Replace with actual image URL
  },
  {
    id: 2,
    category: "METALS AND MINERS",
    title:
      "(URANIUM) YELLOW CAKE CEO: Primary uranium supply WAY BEHIND rapidly growing demand!",
    author: "READ THE ENTIRE MINING.COM ARTICLE HERE!",
    readTime: "1 MIN READ",
    date: "OCT 25",
    image:
      "https://dfstudio-d420.kxcdn.com/wordpress/wp-content/uploads/2019/06/digital_camera_photo-1080x675.jpg", // Replace with actual image URL
  },
  {
    id: 3,
    category: "EXCELSIOR PROSPERITY SUBSTACK",
    title: "Commodity Global Expo - Gold, Silver, Copper, and Uranium",
    author: "Excelsior Prosperity w/ Shad Marquitz (10/29/2024)",
    readTime: "11 MIN READ",
    date: "OCT 30",
    image:
      "https://dfstudio-d420.kxcdn.com/wordpress/wp-content/uploads/2019/06/digital_camera_photo-1080x675.jpg", // Replace with actual image URL
  },
  {
    id: 4,
    category: "METALS AND MINERS",
    title:
      "(URANIUM) YELLOW CAKE CEO: Primary uranium supply WAY BEHIND rapidly growing demand!",
    author: "READ THE ENTIRE MINING.COM ARTICLE HERE!",
    readTime: "1 MIN READ",
    date: "OCT 25",
    image:
      "https://dfstudio-d420.kxcdn.com/wordpress/wp-content/uploads/2019/06/digital_camera_photo-1080x675.jpg", // Replace with actual image URL
  },
];

const HomeLUraniumSubstacks = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-gray-800 capitalize border-b border-gray-300 pb-2 mb-4">
        Uranium Substacks
      </h2>
      <div className="space-y-6">
        {uraniumPosts.map((post) => (
          <div
            key={post.id}
            className={`flex items-start justify-between space-x-4 pb-4 ${
              post.id === uraniumPosts[uraniumPosts.length - 1].id
                ? ""
                : "border-b border-gray-300"
            }`}
          >
            <div className="flex flex-col flex-grow">
              <p className="text-xs font-semibold text-gray-600">
                {post.category}
              </p>
              <h3 className="text-md font-bold text-gray-800 mt-1">
                {post.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{post.author}</p>
              <p className="text-xs text-gray-500 mt-2">{post.readTime}</p>
            </div>
            <div className="flex flex-col items-end space-y-2">
              <span className="text-xs text-gray-500">{post.date}</span>
              <div className="w-[80px] h-[75px] overflow-hidden rounded-md">
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeLUraniumSubstacks;
