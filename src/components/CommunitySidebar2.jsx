// import React, { useState } from "react";
// import {
//   RiAddLine,
//   RiSendPlaneFill,
//   RiImageAddLine,
//   RiCloseLine,
// } from "react-icons/ri";

// const CommunitySidebar = ({
//   auth,
//   navigate,
//   postTitle,
//   setPostTitle,
//   newPost,
//   setNewPost,
//   postImage,
//   setPostImage,
//   sendPost,
// }) => {
//   return (
//     <div className="w-[450px] bg-gray-50 p-4 space-y-6">
//       {auth.user ? (
//         <div className="bg-white p-4 rounded-lg">
//           <h2 className="text-xl font-semibold mb-4 flex items-center">
//             {/* <RiAddLine className="mr-2" />  */}
//             Create Post
//           </h2>
//           <input
//             type="text"
//             placeholder="Post Title"
//             value={postTitle}
//             onChange={(e) => setPostTitle(e.target.value)}
//             className="w-full p-2 mb-3 border rounded"
//           />
//           <textarea
//             placeholder="What's on your mind?"
//             value={newPost}
//             onChange={(e) => setNewPost(e.target.value)}
//             className="w-full p-2 h-32 border rounded mb-3"
//           />
//           <div className="flex items-center space-x-2">
//             <label className="cursor-pointer">
//               <input
//                 type="file"
//                 className="hidden"
//                 onChange={(e) => setPostImage(e.target.files[0])}
//               />
//               <div className="bg-gray-100 p-3 rounded">
//                 <RiImageAddLine />
//               </div>
//             </label>
//             <button
//               onClick={sendPost}
//               className="flex-1 bg-green text-white p-2 rounded flex items-center justify-center"
//             >
//               <RiSendPlaneFill className="mr-2" /> Post
//             </button>
//           </div>
//           {postImage && (
//             <div className="mt-3 relative">
//               <img
//                 src={URL.createObjectURL(postImage)}
//                 alt="Preview"
//                 className="w-full h-32 object-cover rounded"
//               />
//               <button
//                 onClick={() => setPostImage(null)}
//                 className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
//               >
//                 <RiCloseLine />
//               </button>
//             </div>
//           )}
//         </div>
//       ) : (
//         <div className="text-center bg-white p-4 rounded-lg">
//           <p className="mb-4">Please log in to create a post</p>
//           <button
//             onClick={() => navigate("/login")}
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Log In
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CommunitySidebar;

import React, { useState } from "react";
import {
  RiAddLine,
  RiSendPlaneFill,
  RiImageAddLine,
  RiCloseLine,
} from "react-icons/ri";

const CommunitySidebar = ({
  auth,
  navigate,
  postTitle,
  setPostTitle,
  newPost,
  setNewPost,
  postImage,
  setPostImage,
  sendPost,
}) => {
  return (
    <div className="w-full md:w-[450px] bg-gray-50 p-4 space-y-6 overflow-y-auto h-auto md:h-fit">
      {auth.user ? (
        <div className="bg-white p-4 rounded-lg">
          <h2 className="text-lg font-bold mb-4 flex items-center">
            Create Post
          </h2>
          <input
            type="text"
            placeholder="Post Title"
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            className="w-full p-2 mb-3 border rounded placeholder:text-sm"
          />
          <textarea
            placeholder="What's on your mind?"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            className="w-full p-2 h-32 border rounded mb-3 placeholder:text-sm"
          />
          <div className="flex items-center space-x-2">
            <label className="cursor-pointer">
              <input
                type="file"
                className="hidden"
                onChange={(e) => setPostImage(e.target.files[0])}
              />
              <div className="bg-gray-100 p-3 rounded">
                <RiImageAddLine />
              </div>
            </label>
            <button
              onClick={sendPost}
              className="flex-1 bg-green hover:bg-green2 transition-all duration-300 text-white p-2 rounded flex items-center justify-center"
            >
              <RiSendPlaneFill className="mr-2" /> Post
            </button>
          </div>
          {postImage && (
            <div className="mt-3 relative">
              <img
                src={URL.createObjectURL(postImage)}
                alt="Preview"
                className="w-full h-32 object-cover rounded"
              />
              <button
                onClick={() => setPostImage(null)}
                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
              >
                <RiCloseLine />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center bg-white p-4 rounded-lg">
          <p className="mb-4">Please log in to create a post</p>
          <button
            onClick={() => navigate("/login")}
            className="bg-green text-white px-4 py-2 rounded"
          >
            Log In
          </button>
        </div>
      )}
    </div>
  );
};

export default CommunitySidebar;
