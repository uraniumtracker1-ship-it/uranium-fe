import { useState, useEffect } from "react";
import { MdEmail, MdModeEdit } from "react-icons/md";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import useLogout from "../hooks/useLogout";
import { LogOut } from "lucide-react";
import { IoMdArrowRoundBack } from "react-icons/io";
import Navbar from "../components/Navbar";

const Profile = () => {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const logout = useLogout();
  const userEmail = auth.user?.email;

  const [bgImage, setBgImage] = useState(
    localStorage.getItem(`${userEmail}-bgImage`) ||
      "https://plus.unsplash.com/premium_photo-1665657351435-96c58da04fd1?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  );
  const [avatarImage, setAvatarImage] = useState(
    localStorage.getItem(`${userEmail}-avatarImage`) ||
      "https://cdn.pixabay.com/photo/2017/11/10/05/48/user-2935527_640.png"
  );

  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(`${userEmail}-bgImage`, bgImage);
      localStorage.setItem(`${userEmail}-avatarImage`, avatarImage);
    }
  }, [bgImage, avatarImage, userEmail]);

  const handleBgImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setBgImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleAvatarImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAvatarImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="relative">
      {/* Fixed Navbar */}
      <Navbar className="fixed top-0 left-0 right-0 z-50" />

      {/* Main Content - Add top padding equal to the height of the Navbar */}
      <div className="pt-24 sm:pt-24 flex flex-col items-center justify-start min-h-screen w-full bg-black1">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute z-[10000] top-28 left-4 text-white bg-black1 p-2 rounded-full hover:bg-zinc-800 sm:top-32"
        >
          <IoMdArrowRoundBack />
        </button>

        {/* Background Image */}
        <div
          className="relative w-full h-52 sm:h-60 md:h-64 lg:h-[22rem] bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          {/* Avatar Section */}
          <div className="absolute top-[45%] sm:top-[40%] lg:top-[50%] z-[1000] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full overflow-hidden border-4 border-white">
              <img
                src={avatarImage}
                alt="User"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 bg-black1 p-1 md:p-2 rounded-full cursor-pointer shadow-md hover:bg-gray-100">
                <label htmlFor="avatarImageUpload" className="cursor-pointer">
                  <MdModeEdit className="text-lime2" size={13} />
                </label>
                <input
                  type="file"
                  id="avatarImageUpload"
                  accept="image/*"
                  onChange={handleAvatarImageChange}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Profile Info Card */}
        <div className="relative -mt-28 sm:-mt-32 md:-mt-40 w-11/12 sm:w-4/5 lg:w-2/3 bg-zinc-800 text-white rounded-lg p-6 sm:p-8 py-10 sm:py-12 flex flex-col items-center">
          <h2 className="text-2xl sm:text-3xl mt-5 font-semibold">
            {auth.user?.name || "User Name"}
          </h2>
          {/* <p className="text-gray-500">@{auth.user?.username || "username"}</p> */}
          <p className="flex gap-x-2 items-center text-white/80 mt-4">
            <MdEmail /> {auth.user?.email || "user@example.com"}
          </p>

          {/* Logout Button */}
          <Link
            to="/"
            onClick={handleLogout}
            className="mt-6 text-black1 bg-lime1 text-[15px] font-semibold px-3 py-1 rounded-sm hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center shadow-inner"
            style={{ boxShadow: "inset 0 10px 12px rgba(0, 0, 0, 0.2)" }}
          >
            <LogOut className="mr-2" size={20} />
            Logout
          </Link>
          <div className="h-[1px] mt-10 w-full bg-white/10 "></div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
