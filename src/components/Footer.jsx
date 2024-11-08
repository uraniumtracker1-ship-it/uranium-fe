// import { useState } from "react";
// import axios from "axios";

// const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       // Replace with your actual API endpoint
//       const response = await axios.post("/api/subscribe", { email });
//       setMessage("Thank you for subscribing!");
//       setEmail("");
//     } catch (error) {
//       setMessage("An error occurred. Please try again.");
//       console.error("Subscription error:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <footer className="bg-[#111111] text-white py-14 px-6 lg:px-[1.2rem]">
//       <div className="lg:w-[90%] mx-auto w-full">
//         <div className="container mx-auto flex flex-col justify-center items-center text-center">
//           {/* Newsletter Subscription Section */}
//           <h2 className="text-[17px] frank sm:text-[23px] font-semibold">
//             Sign Up For Our Newsletter
//           </h2>
//           <p className="text-sm publicsans mt-3 font-normal text-white/50">
//             Receive uranium market updates and 70% off our premium reports.
//           </p>
//           {/* Email Subscription Form */}
//           <form
//             onSubmit={handleSubmit}
//             className="flex flex-col sm:flex-row justify-center items-center mt-6 w-full max-w-[600px]"
//           >
//             <input
//               type="email"
//               placeholder="Enter your email address"
//               className="px-4 py-2 rounded-sm mb-4 sm:mb-0 sm:mr-2 w-full bg-white/5 text-white focus:outline-none placeholder:text-[14px]"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <button
//               type="submit"
//               className="bg-lime1 rounded-sm text-black text-[15px] font-bold px-6 py-2 hover:bg-lime2 transition-all duration-200"
//               disabled={isLoading}
//             >
//               {isLoading ? "Subscribing..." : "Subscribe"}
//             </button>
//           </form>
//           {message && <p className="mt-2 text-sm">{message}</p>}
//           {/* Social Media Icons */}
//           <div className="flex justify-center space-x-5 mt-6">
//             <a
//               href="#"
//               className="text-zinc-400 transition ease-in-out duration-300 hover:text-zinc-100"
//             >
//               <i className="ri-facebook-fill text-xl"></i>
//             </a>
//             <a
//               href="#"
//               className="text-zinc-400 transition ease-in-out duration-300 hover:text-zinc-100"
//             >
//               <i className="ri-twitter-fill text-xl"></i>
//             </a>
//             <a
//               href="#"
//               className="text-zinc-400 transition ease-in-out duration-300 hover:text-zinc-100"
//             >
//               <i className="ri-instagram-line text-xl"></i>
//             </a>
//             <a
//               href="#"
//               className="text-zinc-400 transition ease-in-out duration-300 hover:text-zinc-100"
//             >
//               <i className="ri-linkedin-box-fill text-xl"></i>
//             </a>
//           </div>
//           {/* Horizontal Line */}
//           <hr className="w-full border-t border-zinc-600 mt-10" />
//           {/* Footer Links and Copyright */}
//           <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-4 text-sm">
//             <div className="sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
//               <a href="/" className="hover:underline text-gray-400">
//                 Home
//               </a>
//               <a href="/news" className="hover:underline text-gray-400">
//                 News
//               </a>
//               <a href="/investments" className="hover:underline text-gray-400">
//                 Uranium Investments
//               </a>
//               <a href="/forum" className="hover:underline text-gray-400">
//                 Forum
//               </a>
//               <a href="/videos" className="hover:underline text-gray-400">
//                 Videos
//               </a>
//               <a href="/data" className="hover:underline text-gray-400">
//                 Data
//               </a>
//               <a href="/calendar" className="hover:underline text-gray-400">
//                 Calendar
//               </a>
//               <a href="/essentials" className="hover:underline text-gray-400">
//                 Uranium 101
//               </a>
//             </div>
//             <p className="text-gray-400 mb-4 sm:mb-0">
//               UraniumTracker. All rights reserved 2024
//             </p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

// import { useState } from "react";
// import axios from "axios";
// import Button from "./Button";
// const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       // Replace with your actual API endpoint
//       const response = await axios.post("/api/subscribe", { email });
//       setMessage("Thank you for subscribing!");
//       setEmail("");
//     } catch (error) {
//       setMessage("An error occurred. Please try again.");
//       console.error("Subscription error:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <footer className="bg-[#111111] text-white py-14 px-6 lg:px-[1.2rem]">
//       <div className="lg:w-[90%] mx-auto w-full">
//         <div className="container mx-auto flex flex-col justify-center items-center text-center">
//           {/* Newsletter Subscription Section */}
//           <h2 className="text-[17px] frank sm:text-[23px] font-semibold">
//             Sign Up For Our Newsletter
//           </h2>
//           <p className="text-sm publicsans mt-3 font-normal text-white/50">
//             Receive uranium market updates and 70% off our premium reports.
//           </p>
//           {/* Email Subscription Form */}
//           <form
//             onSubmit={handleSubmit}
//             className="flex flex-col sm:flex-row justify-center items-center mt-6 w-full max-w-[600px]"
//           >
//             <input
//               type="email"
//               placeholder="Enter your email address"
//               className="px-4 py-2 rounded-sm mb-4 sm:mb-0 sm:mr-2 w-full bg-white/5 text-white focus:outline-none placeholder:text-[14px] placeholder:text-white/50"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             {/* <button
//               type="submit"
//               className="bg-lime1 rounded-sm text-black text-[15px] font-bold px-6 py-2 hover:bg-lime2 transition-all duration-200"
//               disabled={isLoading}
//             >
//               {isLoading ? "Subscribing..." : "Subscribe"}
//             </button> */}
//             <Button
//               text={isLoading ? "Subscribing..." : "Subscribe"}
//               type="submit"
//               disabled={isLoading}
//             />
//           </form>
//           {message && <p className="mt-2 text-sm">{message}</p>}
//           {/* Social Media Icons */}
//           <div className="flex justify-center space-x-5 mt-6">
//             <a
//               href="#"
//               className="text-zinc-400 transition ease-in-out duration-300 hover:text-zinc-100"
//             >
//               <i className="ri-facebook-fill text-xl"></i>
//             </a>
//             <a
//               href="#"
//               className="text-zinc-400 transition ease-in-out duration-300 hover:text-zinc-100"
//             >
//               <i className="ri-twitter-fill text-xl"></i>
//             </a>
//             <a
//               href="#"
//               className="text-zinc-400 transition ease-in-out duration-300 hover:text-zinc-100"
//             >
//               <i className="ri-instagram-line text-xl"></i>
//             </a>
//             <a
//               href="#"
//               className="text-zinc-400 transition ease-in-out duration-300 hover:text-zinc-100"
//             >
//               <i className="ri-linkedin-box-fill text-xl"></i>
//             </a>
//           </div>
//           {/* Horizontal Line */}
//           <hr className="w-full border-t border-zinc-600 mt-10" />
//           {/* Footer Links and Copyright */}
//           <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-4 text-sm">
//             {/* Ensure links are always in a row */}
//             <div className="flex flex-wrap justify-center sm:justify-start space-x-3">
//               <a href="/" className="hover:underline text-white/50">
//                 Home
//               </a>
//               <a href="/news" className="hover:underline text-white/50">
//                 News
//               </a>
//               <a href="/investments" className="hover:underline text-white/50">
//                 Uranium Investments
//               </a>
//               <a href="/forum" className="hover:underline text-white/50">
//                 Community
//               </a>
//               <a href="/videos" className="hover:underline text-white/50">
//                 Videos
//               </a>
//               <a href="/data" className="hover:underline text-white/50">
//                 Data
//               </a>
//               <a href="/calendar" className="hover:underline text-white/50">
//                 Calendar
//               </a>
//               <a href="/essentials" className="hover:underline text-white/50">
//                 Uranium 101
//               </a>
//             </div>
//             <p className="text-white/50 mt-4 sm:mt-0 text-center">
//               UraniumTracker. All rights reserved 2024
//             </p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

// footer with mockup ================================================================================================================

// import { useState } from "react";
// import axios from "axios";
// import img from "../assets/news-mobile2.png"

// const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       const response = await axios.post("/api/subscribe", { email });
//       setMessage("Thank you for subscribing!");
//       setEmail("");
//     } catch (error) {
//       setMessage("An error occurred. Please try again.");
//       console.error("Subscription error:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <footer className="bg-lime2/5 text-white py-14 px-6 lg:px-20 ">
//       <div className="lg:w-[94%] mx-auto w-full">
//         <div className="container mx-auto flex flex-col justify-between lg:flex-row">
//           {/* Text Content */}
//           <div className="text-content lg:w-1/2 flex flex-col justify-center">
//             <h1 className="text-2xl sm:text-[1.5rem] md:text-4xl font-semibold mb-4 leading-tight frank">
//               Everything You Need to Navigate the Uranium Market – All in One
//               Place
//             </h1>
//             <p className="text-xs sm:text-[13px] md:text-[14.5px] mb-8 text-white/60 font-light">
//               With demand for clean energy on the rise, many investors are
//               looking for the next big opportunity in uranium. We're here to
//               help. Sign up to receive our best insights and updates every week.
//             </p>

//             {/* Email Subscription Form */}
//             <form
//               onSubmit={handleSubmit}
//               className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0"
//             >
//               <input
//                 type="email"
//                 placeholder="E-mail address"
//                 className="p-4 py-2 rounded-l-sm w-full sm:w-72 border border-lime2 bg-transparent text-white placeholder-white/45 placeholder:font-light focus:outline-none  focus:ring-lime2 h-10"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className={`h-10 px-6 rounded-r-sm bg-lime2 text-black1 ${
//                   isLoading ? "cursor-not-allowed opacity-50" : ""
//                 }`}
//               >
//                 {isLoading ? "Subscribing..." : "Sign Up Free"}
//               </button>
//             </form>

//             {/* Privacy Policy Text */}
//             <p className="w-full md:w-[90%] text-xs sm:text-[13px] md:text-sm mt-7 text-white/60 font-light">
//               By entering your email, you will begin receiving occasional
//               marketing messages. You can unsubscribe at any time.{" "}
//               <a href="#" className="underline">
//                 Privacy policy
//               </a>
//               .
//             </p>

//             {message && <p className="mt-4 text-zinc-300">{message}</p>}
//           </div>

//           {/* Image Content */}
//           <div className="image-content mt-10 lg:mt-0 lg:w-[35%] flex overflow-hidden">
//             <img
//               src={img}
//               alt="Phone with email example"
//               className="max-w-xs lg:max-w-sm scale-[] mt- object-cover w-full h-full object-top"
//             />
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


// footer with mockup light theme  =================================================================================================================================================================================================================================================================


import { useState } from "react";
import axios from "axios";
import img from "../assets/news-mobile2.png"

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await axios.post("/api/subscribe", { email });
      setMessage("Thank you for subscribing!");
      setEmail("");
    } catch (error) {
      setMessage("An error occurred. Please try again.");
      console.error("Subscription error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-gray-100 text-black1 py-14 px-6 md:px-10 ">
      <div className="lg:w-[96%] mx-auto w-full">
        <div className="container mx-auto flex flex-col justify-between lg:flex-row">
          {/* Text Content */}
          <div className="text-content lg:w-1/2 flex flex-col justify-center">
            <h1 className="text-2xl sm:text-[1.5rem] md:text-4xl font-semibold mb-4 leading-tight frank">
              Everything You Need to Navigate the Uranium Market – All in One
              Place
            </h1>
            <p className="text-xs sm:text-[13px] md:text-[14.5px] mb-8 text-black1/70 font-normal">
              With demand for clean energy on the rise, many investors are
              looking for the next big opportunity in uranium. We're here to
              help. Sign up to receive our best insights and updates every week.
            </p>

            {/* Email Subscription Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0"
            >
              <input
                type="email"
                placeholder="E-mail address"
                className="p-4 py-2 rounded-l-sm w-full sm:w-72 border border-green2 bg-transparent text-black1 placeholder-black1/75 placeholder:font-light focus:outline-none  focus:ring-green2 h-10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                disabled={isLoading}
                className={`h-10 px-6 rounded-r-sm bg-green2 text-white font-light frank text-[14px] ${
                  isLoading ? "cursor-not-allowed opacity-50" : ""
                }`}
              >
                {isLoading ? "Subscribing..." : "Sign Up Free"}
              </button>
            </form>

            {/* Privacy Policy Text */}
            <p className="w-full md:w-[90%] text-xs sm:text-[13px] md:text-sm mt-7 text-black1/70 font-normal">
              By entering your email, you will begin receiving occasional
              marketing messages. You can unsubscribe at any time.{" "}
              <a href="#" className="underline">
                Privacy policy
              </a>
              .
            </p>

            {message && <p className="mt-4 text-zinc-300">{message}</p>}
          </div>

          {/* Image Content */}
          <div className="image-content mt-10 lg:mt-0 lg:w-[35%] flex overflow-hidden">
            <img
              src={img}
              alt="Phone with email example"
              className="max-w-xs lg:max-w-sm scale-[] mt- object-cover w-full h-full object-top"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
