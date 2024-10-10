// import React, { useState, useEffect } from "react";
// import ForumPost from "./ForumPost";

// const ForumPostList = ({ categoryPosts }) => {
//   const [postsState, setPostsState] = useState([]);

//   useEffect(() => {
//     setPostsState(categoryPosts);
//   }, [categoryPosts]);

//   return (
//     <div>
//       {postsState.map((post, index) => (
//         <ForumPost
//           key={post.id}
//           post={post}
//           isLastPost={index === postsState.length - 1}
//           setPostsState={setPostsState}
//         />
//       ))}
//     </div>
//   );
// };

// export default ForumPostList;

import React, { useState, useEffect } from "react";
import ForumPost from "./ForumPost";
import Loader from "./Loader";

const ForumPostList = ({ categoryPosts }) => {
  const [postsState, setPostsState] = useState([]);
  const [loading, setLoading] = useState(true); // Initialize loading state

  useEffect(() => {
    if (categoryPosts.length > 0) {
      setPostsState(categoryPosts);
      setLoading(false); // Turn off loader when posts are loaded
    }
  }, [categoryPosts]);

  return (
    <div>
      {loading ? (
        // Display loader while loading
        <Loader />
      ) : (
        // Display posts once loaded
        postsState.map((post, index) => (
          <ForumPost
            key={post.id}
            post={post}
            isLastPost={index === postsState.length - 1}
            setPostsState={setPostsState}
          />
        ))
      )}
    </div>
  );
};

export default ForumPostList;
