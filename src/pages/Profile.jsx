// import { useState, useEffect } from "react";
// import { MdEmail, MdModeEdit } from "react-icons/md";

// const Profile = () => {
//   // State for Background and Avatar Images
//   const [bgImage, setBgImage] = useState(
//     localStorage.getItem("bgImage") ||
//       "https://plus.unsplash.com/premium_photo-1665657351435-96c58da04fd1?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//   );
//   const [avatarImage, setAvatarImage] = useState(
//     localStorage.getItem("avatarImage") ||
//       "https://randomuser.me/api/portraits/women/47.jpg"
//   );

//   // Effect to update localStorage on state change
//   useEffect(() => {
//     localStorage.setItem("bgImage", bgImage);
//     localStorage.setItem("avatarImage", avatarImage);
//   }, [bgImage, avatarImage]);

//   // Handle background image change
//   const handleBgImageChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       setBgImage(URL.createObjectURL(e.target.files[0]));
//     }
//   };

//   // Handle avatar image change
//   const handleAvatarImageChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       setAvatarImage(URL.createObjectURL(e.target.files[0]));
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-start min-h-screen w-full bg-black1">
//       {/* Background Image */}
//       <div
//         className="relative w-full h-60  md:h-64 lg:h-[22rem] bg-cover bg-center"
//         style={{ backgroundImage: `url(${bgImage})` }}
//       >
//         {/* Avatar Section (Placed within Background) */}
//         <div className="absolute top-[50%] sm:top-[35%] lg:top-[50%] z-[1000] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
//           <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full overflow-hidden border-4 border-white">
//             <img
//               src={avatarImage}
//               alt="User"
//               className="w-full h-full object-cover"
//             />

//             {/* Edit Icon for Avatar Image */}
//             <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 bg-black1 p-1 md:p-2 rounded-full cursor-pointer shadow-md hover:bg-gray-100">
//               <label htmlFor="avatarImageUpload" className="cursor-pointer">
//                 <MdModeEdit className="text-lime2" size={13} />
//               </label>
//               {/* Hidden file input for avatar */}
//               <input
//                 type="file"
//                 id="avatarImageUpload"
//                 accept="image/*"
//                 onChange={handleAvatarImageChange}
//                 className="hidden"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Edit Icon for Background Image */}
//         <div className="absolute top-4  right-4 flex items-center gap-2">
//           <label
//             htmlFor="bgImageUpload"
//             className="bg-black1 p-1 md:p-2 rounded-full cursor-pointer shadow-md hover:bg-gray-100"
//           >
//             <MdModeEdit className="text-lime2" size={14} />
//           </label>
//           {/* Hidden file input for background */}
//           <input
//             type="file"
//             id="bgImageUpload"
//             accept="image/*"
//             onChange={handleBgImageChange}
//             className="hidden"
//           />
//         </div>
//       </div>

//       {/* White Card (Profile Info) */}
//       <div className="relative -mt-32 sm:-mt-40 w-11/12 sm:w-4/5 lg:w-2/3 bg-zinc-800 text-white rounded-lg p-6 sm:p-8 py-10 sm:py-12 flex flex-col items-center">
//         <h2 className="text-2xl sm:text-3xl mt-5 font-semibold">
//           Jenna Stones
//         </h2>
//         <p className="text-gray-500">@jenna20</p>
//         <br />

//         <p className="flex gap-x-2 items-center text-white/80">
//           <MdEmail /> jennastones@gmail.com
//         </p>

//         <div className="h-[1px] mt-10 w-full bg-white/10 "></div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

// import { useState, useEffect } from "react";
// import { MdEmail, MdModeEdit } from "react-icons/md";
// import { useAuth } from "../hooks/useAuth";

// const Profile = () => {
//   const { auth } = useAuth();

//   const [bgImage, setBgImage] = useState(
//     localStorage.getItem("bgImage") ||
//       "https://plus.unsplash.com/premium_photo-1665657351435-96c58da04fd1?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//   );
//   const [avatarImage, setAvatarImage] = useState(
//     localStorage.getItem("avatarImage") ||
//       auth.user?.profileImage ||
//       "https://cdn.pixabay.com/photo/2017/11/10/05/48/user-2935527_640.png"
//   );

//   useEffect(() => {
//     localStorage.setItem("bgImage", bgImage);
//     localStorage.setItem("avatarImage", avatarImage);
//   }, [bgImage, avatarImage]);

//   const handleBgImageChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64String = reader.result;
//         setBgImage(base64String);
//         localStorage.setItem("bgImage", base64String);
//       };
//       reader.readAsDataURL(e.target.files[0]);
//     }
//   };

//   const handleAvatarImageChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64String = reader.result;
//         setAvatarImage(base64String);
//         localStorage.setItem("avatarImage", base64String);
//       };
//       reader.readAsDataURL(e.target.files[0]);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-start min-h-screen w-full bg-black1">
//       {/* Background Image */}
//       <div
//         className="relative w-full h-60 md:h-64 lg:h-[22rem] bg-cover bg-center"
//         style={{ backgroundImage: `url(${bgImage})` }}
//       >
//         {/* Avatar Section (Placed within Background) */}
//         <div className="absolute top-[50%] sm:top-[35%] lg:top-[50%] z-[1000] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
//           <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full overflow-hidden border-4 border-white">
//             <img
//               src={avatarImage}
//               alt="User"
//               className="w-full h-full object-cover"
//             />

//             {/* Edit Icon for Avatar Image */}
//             <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 bg-black1 p-1 md:p-2 rounded-full cursor-pointer shadow-md hover:bg-gray-100">
//               <label htmlFor="avatarImageUpload" className="cursor-pointer">
//                 <MdModeEdit className="text-lime2" size={13} />
//               </label>
//               {/* Hidden file input for avatar */}
//               <input
//                 type="file"
//                 id="avatarImageUpload"
//                 accept="image/*"
//                 onChange={handleAvatarImageChange}
//                 className="hidden"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Edit Icon for Background Image */}
//         <div className="absolute top-4  right-4 flex items-center gap-2">
//           <label
//             htmlFor="bgImageUpload"
//             className="bg-black1 p-1 md:p-2 rounded-full cursor-pointer shadow-md hover:bg-gray-100"
//           >
//             <MdModeEdit className="text-lime2" size={14} />
//           </label>
//           {/* Hidden file input for background */}
//           <input
//             type="file"
//             id="bgImageUpload"
//             accept="image/*"
//             onChange={handleBgImageChange}
//             className="hidden"
//           />
//         </div>
//       </div>

//       {/* White Card (Profile Info) */}
//       <div className="relative -mt-32 sm:-mt-40 w-11/12 sm:w-4/5 lg:w-2/3 bg-zinc-800 text-white rounded-lg p-6 sm:p-8 py-10 sm:py-12 flex flex-col items-center">
//         <h2 className="text-2xl sm:text-3xl mt-5 font-semibold">
//           {auth.user?.name || "User Name"}
//         </h2>
//         {/* <p className="text-gray-500">@{auth.user?.username || "username"}</p> */}
//         <br />

//         <p className="flex gap-x-2 items-center text-white/80">
//           <MdEmail /> {auth.user?.email || "user@example.com"}
//         </p>

//         <div className="h-[1px] mt-10 w-full bg-white/10 "></div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

import { useState, useEffect } from "react";
import { MdEmail, MdModeEdit } from "react-icons/md";
import { useAuth } from "../hooks/useAuth";

const Profile = () => {
  const { auth } = useAuth();
  const userEmail = auth.user?.email;

  const [bgImage, setBgImage] = useState(
    localStorage.getItem(`${userEmail}-bgImage`) ||
      "https://plus.unsplash.com/premium_photo-1665657351435-96c58da04fd1?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  );
  const [avatarImage, setAvatarImage] = useState(
    localStorage.getItem(`${userEmail}-avatarImage`) ||
      auth.user?.profileImage ||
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
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setBgImage(base64String);
        localStorage.setItem(`${userEmail}-bgImage`, base64String);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleAvatarImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setAvatarImage(base64String);
        localStorage.setItem(`${userEmail}-avatarImage`, base64String);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-full bg-black1">
      {/* Background Image */}
      <div
        className="relative w-full h-60 md:h-64 lg:h-[22rem] bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Avatar Section (Placed within Background) */}
        <div className="absolute top-[50%] sm:top-[35%] lg:top-[50%] z-[1000] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full overflow-hidden border-4 border-white">
            <img
              src={avatarImage}
              alt="User"
              className="w-full h-full object-cover"
            />

            {/* Edit Icon for Avatar Image */}
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 bg-black1 p-1 md:p-2 rounded-full cursor-pointer shadow-md hover:bg-gray-100">
              <label htmlFor="avatarImageUpload" className="cursor-pointer">
                <MdModeEdit className="text-lime2" size={13} />
              </label>
              {/* Hidden file input for avatar */}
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

        {/* Edit Icon for Background Image */}
        <div className="absolute top-4  right-4 flex items-center gap-2">
          <label
            htmlFor="bgImageUpload"
            className="bg-black1 p-1 md:p-2 rounded-full cursor-pointer shadow-md hover:bg-gray-100"
          >
            <MdModeEdit className="text-lime2" size={14} />
          </label>
          {/* Hidden file input for background */}
          <input
            type="file"
            id="bgImageUpload"
            accept="image/*"
            onChange={handleBgImageChange}
            className="hidden"
          />
        </div>
      </div>

      {/* White Card (Profile Info) */}
      <div className="relative -mt-32 sm:-mt-40 w-11/12 sm:w-4/5 lg:w-2/3 bg-zinc-800 text-white rounded-lg p-6 sm:p-8 py-10 sm:py-12 flex flex-col items-center">
        <h2 className="text-2xl sm:text-3xl mt-5 font-semibold">
          {auth.user?.name || "User Name"}
        </h2>
        {/* <p className="text-gray-500">@{auth.user?.username || "username"}</p> */}
        <br />

        <p className="flex gap-x-2 items-center text-white/80">
          <MdEmail /> {auth.user?.email || "user@example.com"}
        </p>

        <div className="h-[1px] mt-10 w-full bg-white/10 "></div>
      </div>
    </div>
  );
};

export default Profile;
