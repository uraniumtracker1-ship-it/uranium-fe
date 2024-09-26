


const CategoryPost = ({ categoryPosts }) => {


  if (!categoryPosts) return <>Loading...</>;


  return (
    <div>
      {categoryPosts?.map((post, index) => (
        <div
          key={post.id}
          className={`bg-zinc-800/30 rounded-md shadow-md p-4 ${
            index < categoryPosts?.length - 1 ? "mb-4" : ""
          }`}
        >
          {/* User Profile and Post Header */}
          <div className="flex items-center mb-6">
            <img
              src={post.user.profileImage}
              alt="Profile"
              className="w-10 h-10 rounded-full mr-4 object-cover"
            />
            <div>
              <h2 className="font-medium frank text-white/95 mb-[2px]">
                {post.user.name}
              </h2>
              <p className="text-[13px] text-white/40 font-normal flex items-center space-x-1">
                <i className="ri-earth-fill"></i>
                <span>{post.user.visibility}</span>
                <span>•</span>
                <span>{post.user.timeAgo}</span>
              </p>
            </div>
          </div>

          {/* Post Content */}
          <p className="text-white/60 lato font-normal mb-6 px-1">
            {post.content}
          </p>

          {/* Post Image */}
          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="w-full rounded-lg mb-4 object-cover"
              style={{ height: "300px" }}
            />
          )}

          {/* Comments and Share Section */}
          <div className="flex items-center justify-between text-sm text-white/60 mb-4">
            <div className="flex gap-2">
              <span>❤️ {post.stats.likes}</span>
            </div>
            <div className="flex gap-3 font-normal text-white/50 lato items-center">
              <span>{post.stats.comments} Comments</span>
              <span className="mx-2">•</span>
              <span>{post.stats.shares} Share</span>
            </div>
          </div>

          {/* Divider */}
          <hr className="my-4 border-white/10" />

          {/* Like, Comment, and Share Buttons */}
          <div className="flex gap-2">
            <button className="flex items-center text-white/40 font-normal hover:text-lime1 pr-2 py-2 rounded">
              <i className="ri-thumb-up-line mr-2"></i> Like
            </button>
            <button className="flex items-center text-white/40 font-normal hover:text-lime1 px-4 py-2 rounded">
              <i className="ri-chat-3-line mr-2"></i> Comment
            </button>
            <button className="flex items-center text-white/40 font-normal hover:text-lime1 px-4 py-2 rounded">
              <i className="ri-share-forward-line mr-2"></i> Share
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryPost;
