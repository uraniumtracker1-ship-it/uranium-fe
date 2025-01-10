// import { useState, useEffect } from "react";
// import { MdEmail } from "react-icons/md";
// import { useAuth } from "../hooks/useAuth";
// import { useNavigate, Link } from "react-router-dom";
// import useLogout from "../hooks/useLogout";
// import { LogOut } from "lucide-react";
// import { IoMdArrowRoundBack } from "react-icons/io";
// import Navbar from "../components/Navbar";

// const Profile = () => {
//   const { auth } = useAuth();
//   // const navigate = useNavigate();
//   const logout = useLogout();
//   const userEmail = auth.user?.email;

//   const dummyAvatarImage =
//     "https://cdn.pixabay.com/photo/2017/11/10/05/48/user-2935527_640.png"; // Dummy avatar image that will always be used

//   const [bgImage, setBgImage] = useState(
//     localStorage.getItem(`${userEmail}-bgImage`) ||
//       "https://img.freepik.com/free-photo/radioactive-waste-barrels-nuclear-waste-repository-generative-ai_8829-2882.jpg?ga=GA1.1.102684365.1710244650&semt=ais_hybrid"
//   );

//   useEffect(() => {
//     if (userEmail) {
//       localStorage.setItem(`${userEmail}-bgImage`, bgImage);
//     }
//   }, [bgImage, userEmail]);

//   const handleBgImageChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       setBgImage(URL.createObjectURL(e.target.files[0]));
//     }
//   };

//   const handleLogout = async () => {
//     await logout();
//     navigate("/");
//   };

//   return (
//     <div className="relative">
//       {/* Fixed Navbar */}
//       <Navbar className="fixed top-0 left-0 right-0 z-50" />

//       {/* Main Content - Add top padding equal to the height of the Navbar */}
//       <div className="pt-24 sm:pt-24 flex flex-col items-center mb-20 justify-start w-full bg-white">
//         {/* Back Button */}
//         {/* <button
//           onClick={() => navigate(-1)}
//           className="absolute z-[10000] top-28 left-4 text-white bg-white p-2 rounded-full hover:bg-zinc-800 sm:top-32"
//         >
//           <IoMdArrowRoundBack />
//         </button> */}

//         {/* Background Image */}
//         <div
//           className="relative w-full h-44 sm:h-[12rem] md:h-[13rem] lg:h-[15rem] bg-cover bg-center -mt-4"
//           style={{ backgroundImage: `url(${bgImage})` }}
//         >
//           {/* Avatar Section */}
//           <div className="absolute top-[35%] sm:top-[33%] lg:top-[36%] z-[1000] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
//             <div className="relative w-[5rem] h-[5rem] sm:w-[6rem] sm:h-[6rem]  lg:w-[6.5rem] lg:h-[6.5rem] rounded-full overflow-hidden border-4 border-white">
//               <img
//                 src={dummyAvatarImage}
//                 alt="User"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Profile Info Card */}
//         <div className="relative -mt-28 sm:-mt-32 md:-mt-40 w-11/12 sm:w-4/5 lg:w-2/3 bg-[#D3EDE1] border border-date/20 text-black1/90 rounded-lg p-0 sm:p-2  md:pt-10 flex flex-col items-center">
//           <h2 className="text-2xl sm:text-3xl mt-14 md:mt-8 font-semibold">
//             {auth.user?.name || "User Name"}
//           </h2>
//           <p className="flex gap-x-2 items-center text-lightgray mt-4">
//             <MdEmail /> {auth.user?.email || "user@example.com"}
//           </p>

//           {/* Logout Button */}
//           <Link
//             to="/"
//             onClick={handleLogout}
//             className="mt-6 text-white bg-green text-[15px] font-semibold px-3 py-1 rounded-sm hover:bg-red-600  transition-all duration-300 flex items-center shadow-inner"
//             // style={{ boxShadow: "inset 0 10px 12px rgba(0, 0, 0, 0.2)" }}
//           >
//             <LogOut className="mr-2" size={20} />
//             Logout
//           </Link>
//           <div className="h-[1px] mt-10 w-full bg-white/10 "></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

// ===============================================================================================================
// profile bg and box removed
// ===============================================================================================================

// import { MdEmail } from "react-icons/md";
// import { useAuth } from "../hooks/useAuth";
// import { useNavigate, Link } from "react-router-dom";
// import useLogout from "../hooks/useLogout";
// import { LogOut } from "lucide-react";
// import Navbar from "../components/Navbar";

// const Profile = () => {
//   const { auth } = useAuth();
//   const logout = useLogout();
//   const userEmail = auth.user?.email;

//   const dummyAvatarImage =
//     "https://cdn.pixabay.com/photo/2017/11/10/05/48/user-2935527_640.png"; // Dummy avatar image that will always be used

//   // Define a static background color
//   const bgColor = "#27ecab"; // Light green background color

//   const handleLogout = async () => {
//     await logout();
//     navigate("/");
//   };

//   return (
//     <div className="relative">
//       {/* Fixed Navbar */}
//       <Navbar className="fixed top-0 left-0 right-0 z-50" />

//       {/* Main Content - Add top padding equal to the height of the Navbar */}
//       <div className="pt-24 sm:pt-24 flex flex-col items-center mb-7 justify-start w-full bg-white">
//         {/* Background Section */}
//         <div
//           className="relative w-full h-16"
//           style={{ backgroundColor: bgColor }}
//         >
//           {/* Avatar Section */}
//           <div className="absolute top-[95%] z-[1000] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
//             <div className="relative w-[5rem] h-[5rem] sm:w-[6rem] sm:h-[6rem] lg:w-[6.5rem] lg:h-[6.5rem] rounded-full overflow-hidden border-4 border-white">
//               <img
//                 src={dummyAvatarImage}
//                 alt="User"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Profile Info Card */}
//         <div className="relative  w-11/12 sm:w-4/5 lg:w-2/3  text-black1/90 g p-0 sm:p-2 md:pt-10 flex flex-col items-center">
//           <h2 className="text-xl md:text-2xl  mt-12 md:mt-4 font-semibold">
//             {auth.user?.name || "User Name"}
//           </h2>
//           <p className="flex gap-x-2 items-center text-lightgray mt-2">
//             <MdEmail /> {auth.user?.email || "user@example.com"}
//           </p>

//           {/* Logout Button */}
//           <Link
//             to="/"
//             onClick={handleLogout}
//             className="mt-4 text-white bg-green text-[15px] font-semibold px-3 py-1 rounded-sm hover:bg-red-600 transition-all duration-300 flex items-center shadow-inner"
//           >
//             <LogOut className="mr-2" size={20} />
//             Logout
//           </Link>
//           <div className="h-[1px] mt-10 w-full bg-white/10 "></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

import { MdEmail } from "react-icons/md";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import useLogout from "../hooks/useLogout";
import { LogOut } from "lucide-react";
import Navbar from "../components/Navbar";
import axiosInstance from "../api/auth"; // Assuming axiosInstance is in utils folder
import { useEffect, useState } from "react";

const Profile = () => {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const logout = useLogout();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const dummyAvatarImage =
    "https://cdn.pixabay.com/photo/2017/11/10/05/48/user-2935527_640.png"; // Dummy avatar image that will always be used

  const bgColor = "#27ecab"; // Light green background color

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // Fetch profile details
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axiosInstance.get("/auth/profile/");
        setProfile(response.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Failed to fetch profile details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  console.log(profile);

  return (
    <div className="relative">
      {/* Fixed Navbar */}
      <Navbar className="fixed top-0 left-0 right-0 z-50" />

      {/* Main Content - Add top padding equal to the height of the Navbar */}
      <div className="pt-24 sm:pt-24 flex flex-col items-center mb-7 justify-start w-full bg-white">
        {/* Background Section */}
        <div
          className="relative w-full h-16"
          style={{ backgroundColor: bgColor }}
        >
          {/* Avatar Section */}
          <div className="absolute top-[95%] z-[1000] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="relative w-[5rem] h-[5rem] sm:w-[6rem] sm:h-[6rem] lg:w-[6.5rem] lg:h-[6.5rem] rounded-full overflow-hidden border-4 border-white">
              <img
                src={dummyAvatarImage}
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Profile Info Card */}
        <div className="relative w-11/12 sm:w-4/5 lg:w-2/3 text-black1/90 g p-0 sm:p-2 md:pt-10 flex flex-col items-center">
          {loading ? (
            <p className="text-lightgray mt-4">Loading...</p>
          ) : error ? (
            <p className="text-red-500 mt-4">{error}</p>
          ) : (
            <>
              <h2 className="text-xl md:text-2xl mt-12 md:mt-4 font-semibold">
                {profile?.name || "User Name"}
              </h2>
              <p className="flex gap-x-2 items-center text-lightgray mt-2">
                <MdEmail /> {profile?.email || "user@example.com"}
              </p>
              <p className="text-lightgray mt-2">
                {profile?.username || "@username"}
              </p>
              {/* Logout Button */}
              <Link
                to="/"
                onClick={handleLogout}
                className="mt-4 text-white bg-green text-[15px] font-semibold px-3 py-1 rounded-sm hover:bg-red-600 transition-all duration-300 flex items-center shadow-inner"
              >
                <LogOut className="mr-2" size={20} />
                Logout
              </Link>
              <div className="h-[1px] mt-10 w-full bg-white/10 "></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
