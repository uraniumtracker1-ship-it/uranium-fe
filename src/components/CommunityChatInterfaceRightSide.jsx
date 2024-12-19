// ChatInterfaceRightContent.jsx
import React from "react";
import { RiSearchLine, RiCloseLine } from "react-icons/ri";
import PostList from "../components/PostList2";
import CommunitySidebar from "../components/CommunitySidebar2";

const CoomunityChatInterfaceRightSide = ({
  searchQuery,
  handleSearchChange,
  isSearchActive,
  searchResults,
  clearSearch,
  posts,
  setPosts,
  auth,
  deletePost,
  likePost,
  openModal,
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
    <div className="flex-1 lg:ml-2 h-full flex flex-col order-1 lg:order-2">
      {/* Search Bar */}
      <div className="bg-gray-50 py-2 px-5 relative">
        <div className="relative">
          <input
            type="text"
            placeholder="Search posts by content, title, hashtags, or author"
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full p-2 pl-10 pr-20 border rounded placeholder:text-sm"
          />
          <RiSearchLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />

          {/* Search Results Indicator */}
          {isSearchActive && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
              <span className="bg-black text-white px-2 py-1 rounded text-xs">
                {searchResults.length} Results
              </span>
              <button
                onClick={clearSearch}
                className="bg-red-500 text-white px-2 py-1 rounded text-xs flex items-center"
              >
                <RiCloseLine className="mr-1" /> Clear
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post List */}
      <div className="flex-1 overflow-y-auto bg-gray-50 p-5">
        <PostList
          posts={posts}
          setPosts={setPosts}
          auth={auth}
          deletePost={deletePost}
          likePost={likePost}
          openModal={openModal}
        />
      </div>

      {/* Create Post Section */}
      <div className="h-auto">
        <div className="bg-white">
          <CommunitySidebar
            auth={auth}
            navigate={navigate}
            postTitle={postTitle}
            setPostTitle={setPostTitle}
            newPost={newPost}
            setNewPost={setNewPost}
            postImage={postImage}
            setPostImage={setPostImage}
            sendPost={sendPost}
            setPosts={setPosts}
          />
        </div>
      </div>
    </div>
  );
};

export default CoomunityChatInterfaceRightSide;
