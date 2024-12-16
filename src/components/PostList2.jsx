import React, { useState } from "react";
import {
  RiUserLine,
  RiDeleteBin6Fill,
  RiThumbUpFill,
  RiSendPlaneLine,
} from "react-icons/ri";
import { BiSolidCommentDetail } from "react-icons/bi";
import PostUtils from "../components/CommunityPostUtils";
import { toast } from "react-toastify";
import GeneralHelpers from "../utils/general-helpers";

const PostList = ({
  posts,
  auth,
  deletePost,
  likePost,
  openModal,
  setPosts,
}) => {
  const [expandedPostComments, setExpandedPostComments] = useState({});
  const [postComments, setPostComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  const {
    formatPostContent,
    formatTimeAgo,
    fetchComments,
    toggleComments,
    addComment,
    deleteComment,
  } = PostUtils({
    auth,
    expandedPostComments,
    setExpandedPostComments,
    postComments,
    setPostComments,
    commentInputs,
    setCommentInputs,
    setPosts,
  });

  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );

  return (
    <div className="space-y-4">
      {sortedPosts.length > 0 ? (
        sortedPosts.map((post) => {
          return (
            <div key={post.id} className="bg-white p-4 rounded-lg relative">
              {/* Post Header */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-base">
                  <span className=" text-purple-900 py-1">
                    [@{post.author_name || "Anonymous"}]
                  </span>{" "}
                  — {post.post_title}
                </h3>

                {/* Delete Post Button */}
                {auth.user?.name === post.author_name && (
                  <button
                    onClick={() => deletePost(post.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <RiDeleteBin6Fill size={16} />
                  </button>
                )}
              </div>

              {/* Post Content */}
              <p className="text-base text-gray-700 mb-3">
                {formatPostContent(post.post_content)}
              </p>

              {/* Post Image */}
              {post.post_image && (
                <img
                  src={post.post_image}
                  alt="Post"
                  className="w-40 h-40 object-cover rounded-lg mb-3 cursor-pointer"
                  onClick={() => openModal(post.post_image)}
                />
              )}

              {/* Post Actions */}
              <div className="flex justify-between items-center mt-5 text-gray-600">
                <div className="flex items-center space-x-3">
                  {/* Like Button */}
                  <button
                    onClick={() => {
                      if (!auth.user) {
                        toast.info("Please login to like this post.");
                        return;
                      }
                      likePost(post.id);
                    }}
                    className="flex items-center text-sm hover:text-green-500"
                  >
                    <RiThumbUpFill className="mr-1 text-sm" />
                    {post.likes_count} Likes
                  </button>

                  {/* Comment Button */}
                  <button
                    onClick={() => {
                      if (!auth.user) {
                        toast.info("Please login to comment on this post.");
                        return;
                      }
                      toggleComments(post.id);
                    }}
                    className="flex items-center text-sm hover:text-green-500"
                  >
                    <BiSolidCommentDetail className="mr-1 text-sm" />
                    {post.comment_count} Comments
                  </button>
                </div>

                {/* Time Display */}
                <div className="text-xs text-gray-500">
                  {formatTimeAgo(post.created_at)}
                </div>
              </div>

              {/* Comments Section */}
              {expandedPostComments[post.id] && (
                <div className="mt-4 border-t pt-3">
                  <div className="flex mb-3">
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      value={commentInputs[post.id] || ""}
                      onChange={(e) =>
                        setCommentInputs((prev) => ({
                          ...prev,
                          [post.id]: e.target.value,
                        }))
                      }
                      className="flex-grow p-2 border rounded focus:outline-none mr-2"
                    />
                    <button
                      onClick={() => addComment(post.id)}
                      className="bg-green text-white px-3 rounded"
                    >
                      <RiSendPlaneLine />
                    </button>
                  </div>

                  {/* Comments List */}
                  {postComments[post.id]?.map((comment) => (
                    <div
                      key={comment.id}
                      className="bg-gray-100 p-2 rounded mb-2 flex justify-between items-center"
                    >
                      <div>
                        <p className="text-xs text-gray-500">
                          {comment.created_by_name} •{" "}
                          {formatTimeAgo(comment.created_at)}
                        </p>
                        <p className="text-sm">{comment.content}</p>
                      </div>
                      {auth.user?.name === comment.created_by_name && (
                        <button
                          onClick={() => deleteComment(post.id, comment.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <RiDeleteBin6Fill size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })
      ) : (
        <div className="text-center text-sm text-gray-500 bg-white p-4 rounded-lg shadow-md">
          No posts yet. Be the first to start a conversation!
        </div>
      )}
    </div>
  );
};

export default PostList;
