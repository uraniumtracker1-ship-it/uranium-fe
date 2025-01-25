import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import noimg from "../assets/no-image.png";
import { SUBSTACKS_DATA } from "../api/uraniumAPI";

const HomeLUraniumSubstacks = () => {
  const [uraniumPosts, setUraniumPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data from the API
    fetch(SUBSTACKS_DATA)
      .then((response) => response.json())
      .then((data) => {
        const formattedPosts = data.map((post) => ({
          id: post.id || Math.random().toString(36).substr(2, 9),
          category: post.category || "",
          title: post.title || "",
          author: post.author || "",
          readTime: post.readTime || "",
          date: post.date || "",
          image: post.image_srcset ? post.image_srcset : post.image || noimg,
          url: post.url || "/", // Include the URL from the API response
        }));

        setUraniumPosts(formattedPosts);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="">
      <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-gray-800 capitalize border-b border-gray-300 pb-2 mb-4 frank">
        Uranium Substacks
      </h2>
      {loading ? (
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-800"></div>
          <span className="ml-3 text-gray-800 font-semibold">Loading...</span>
        </div>
      ) : (
        <div className="space-y-4">
          {uraniumPosts.slice(0, 3).map((post) => (
            <Link
              target="_blank"
              key={post?.id}
              to={post?.url}
              className="flex items-start justify-between space-x-4 pb-4 cursor-pointer"
            >
              <div className="flex flex-col flex-grow">
                {post.category && (
                  <p className="text-xs font-semibold text-gray-600">
                    {post?.category || "Uncategorized"}
                  </p>
                )}
                {post.title && (
                  <h3 className="text-md font-bold text-gray-800 mt-1">
                    {post?.title && post.title.length > 70
                      ? `${post.title.substring(0, 100)}...`
                      : post?.title || "No title"}
                  </h3>
                )}
                {post.author && (
                  <p className="text-sm text-gray-500 mt-1">
                    {post?.author || "Unknown"}
                  </p>
                )}
                {post.readTime && (
                  <p className="text-xs text-gray-500 mt-2">
                    {post?.readTime || "Unknown"}
                  </p>
                )}
              </div>
              <div className="flex flex-col items-end space-y-2">
                {/* {post.date && (
                  <span className="text-xs text-gray-500">
                    {post?.date || "Unknown"}
                  </span>
                )} */}
                <div className="w-[80px] h-[75px] overflow-hidden rounded-md">
                  <img
                    src={post?.image || noimg}
                    alt={post?.title || "No image"}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeLUraniumSubstacks;
