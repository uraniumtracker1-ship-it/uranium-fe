// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const HomeLUraniumSubstacks = () => {
//   const [uraniumPosts, setUraniumPosts] = useState([]);

//   useEffect(() => {
//     // Fetch data from the API
//     fetch("https://web-production-d96b.up.railway.app/api/substack-data")
//       .then((response) => response.json())
//       .then((data) => {
//         const formattedPosts = data.map((post) => ({
//           id: post.id || Math.random().toString(36).substr(2, 9),
//           category: post.category || "Category not found",
//           title: post.title || "Title not found",
//           author: post.author || "Author not found",
//           readTime: post.readTime || "Read time not found",
//           date: post.date || "Date not found",
//           image: post.image_srcset
//             ? post.image_srcset.split(",")[0].split(" ")[0]
//             : post.image || "https://via.placeholder.com/150",
//         }));
//         setUraniumPosts(formattedPosts);
//       })
//       .catch((error) => console.error("Error fetching posts:", error));
//   }, []);

//   return (
//     <div className="max-w-3xl mx-auto">
//       <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-gray-800 capitalize border-b border-gray-300 pb-2 mb-4">
//         Uranium Substacks
//       </h2>
//       <div className="space-y-6">
//         {uraniumPosts.map((post) => (
//           <Link
//             key={post.id}
//             to={`/substacks/${post.id}`} // Navigate with only id
//             className="flex items-start justify-between space-x-4 pb-4 cursor-pointer"
//           >
//             <div className="flex flex-col flex-grow">
//               <p className="text-xs font-semibold text-gray-600">
//                 {post.category}
//               </p>
//               <h3 className="text-md font-bold text-gray-800 mt-1">
//                 {post.title}
//               </h3>
//               <p className="text-sm text-gray-500 mt-1">{post.author}</p>
//               <p className="text-xs text-gray-500 mt-2">{post.readTime}</p>
//             </div>
//             <div className="flex flex-col items-end space-y-2">
//               <span className="text-xs text-gray-500">{post.date}</span>
//               <div className="w-[80px] h-[75px] overflow-hidden rounded-md">
//                 <img
//                   src={post.image}
//                   alt={post.title}
//                   className="object-cover w-full h-full"
//                 />
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default HomeLUraniumSubstacks;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HomeLUraniumSubstacks = () => {
  const [uraniumPosts, setUraniumPosts] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    // Fetch data from the API
    fetch("https://web-production-d96b.up.railway.app/api/substack-data")
      .then((response) => response.json())
      .then((data) => {
        const formattedPosts = data.map((post) => ({
          id: post.id || Math.random().toString(36).substr(2, 9),
          category: post.category || "Category not found",
          title: post.title || "Title not found",
          author: post.author || "Author not found",
          readTime: post.readTime || "Read time not found",
          date: post.date || "Date not found",
          image: post.image_srcset
            ? post.image_srcset.split(",")[0].split(" ")[0]
            : post.image || "https://via.placeholder.com/150",
        }));
        setUraniumPosts(formattedPosts);
        setLoading(false); // Set loading to false after data is loaded
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
        setLoading(false); // Set loading to false even if there's an error
      });
  }, []);

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-gray-800 capitalize border-b border-gray-300 pb-2 mb-4">
        Uranium Substacks
      </h2>
      {loading ? ( // Display loader while loading is true
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-800"></div>
          <span className="ml-3 text-gray-800 font-semibold">Loading...</span>
        </div>
      ) : (
        <div className="space-y-6">
          {uraniumPosts.slice(0, 5).map((post) => (
            <Link
              key={post.id}
              to={`/substacks/${post.id}`}
              className="flex items-start justify-between space-x-4 pb-4 cursor-pointer"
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
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeLUraniumSubstacks;
