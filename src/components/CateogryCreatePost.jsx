import { useRef, useState } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { toast } from "react-toastify";


const CateogryCreatePost = ({ id, fetchCategoryPosts }) => {
  const [loading, setLoading] = useState(false);
  const axiosPrivate = useAxiosPrivate();
  const imageRef = useRef();



  const [post, setPost] = useState({
    title: "",
    content: "",
    image: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();


    try {
      setLoading(true);

      console.log("post -----------", post);
      const formData = new FormData();

      formData.append("category", id);
      formData.append("post_title", post.title);
      formData.append("post_content", post.title);
      if(post.image){
        formData.append("post_image", post.image);
      }

      await axiosPrivate.post("/api/forum/posts/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await fetchCategoryPosts(id);
      setPost({
        content: "",
        image: null,
        title: "",
      });
      imageRef.current.value = null;
      toast.success("Post created successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-800/30 p-6 rounded-md shadow-md">
      <div className="flex flex-col">
        {/* Avatar and Textarea */}
        <div className="flex items-start space-x-4 mb-4">
          <img
            src="https://cdn.pixabay.com/photo/2024/06/13/05/31/men-8826710_640.jpg"
            alt="Avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
           <div className="flex flex-col space-y-4 w-full">
           <textarea
            rows="1"
            value={post.title}
            onChange={(e) => setPost({ ...post, title: e.target.value })}
            placeholder="Write post title here..."
            className="bg-black1 text-white w-full p-4 border-none focus:outline-none resize-y rounded-md placeholder-white/20"
          ></textarea>
          <textarea
            rows="5"
            value={post.content}
            onChange={(e) => setPost({ ...post, content: e.target.value })}
            placeholder="Share what are you thinking here..."
            className="bg-black1 text-white w-full p-4 border-none focus:outline-none resize-y rounded-md placeholder-white/20"
          ></textarea>
           </div>
        </div>

        <hr className="my-4 border-white/10" />

        {/* File Input and Post Button */}
        <div className="flex items-center justify-between">
          <div className="flex space-x-4">
            <label
              htmlFor="galleryInput"
              className="cursor-pointer text-white/30"
            >
              <i
                className={`ri-image-fill text-xl hover:text-lime2 ${
                  post.image ? "text-lime2" : "text-white/30"
                }`}
              ></i>
            </label>
            <input
              type="file"
              ref={imageRef}
              id="galleryInput"
              onChange={(e) => {
                console.log("e.target.files[0] ---------", e.target.files[0]);
                setPost({ ...post, image: e.target.files[0] });
              }}
              accept="image/*"
              className="hidden"
            />

            <label htmlFor="pinInput" className="cursor-pointer text-white/30">
              <i className="ri-attachment-2 text-xl hover:text-lime2"></i>
            </label>
            <input type="file" id="pinInput" className="hidden" />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-lime1 flex items-center px-3 pr-[14px] py-[3px] font-medium rounded-sm text-black hover:bg-lime2 cursor-pointer"
          >
            <i className="ri-send-plane-fill text-[18px] mt-1 mr-2"></i>
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default CateogryCreatePost;
