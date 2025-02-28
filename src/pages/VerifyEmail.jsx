// import { useState } from "react";
// import axiosInstance from "../api/axios";
// import { toast } from "react-toastify";
// import { useNavigate, useParams } from "react-router-dom";
// import logo from "../assets/logo.png";

// const VerifyEmail = () => {
//   const { uidb64, token } = useParams();
//   const navigate = useNavigate();
//   const [isVerifying, setIsVerifying] = useState(false);

//   const handleSubmit = async () => {
//     setIsVerifying(true);
//     try {
//       const response = await axiosInstance.get(
//         `/auth/verify-email/${uidb64}/${token}`
//       );
//       toast.success(
//         "Your email has been successfully verified! You can now proceed with using your account.",
//         {
//           position: "top-right",
//           autoClose: 3000,
//         }
//       );
//       navigate("/thankyou");
//     } catch (error) {
//       console.error("Error email verification:", error);
//       const errorMessage =
//         error?.response?.data?.error ||
//         "Failed to verify email. Please try again later.";
//       toast.error(errorMessage, {
//         position: "top-right",
//         autoClose: 3000,
//       });
//       navigate("/login");
//     } finally {
//       setIsVerifying(false);
//     }
//   };

//   return (
//     <div className="flex flex-col justify-center items-center min-h-screen bg-black1">
//       <div className="w-auto h-[90px] my-6 mx-auto -mt-4">
//         <img src={logo} alt="" className="w-full h-full object-contain" />
//       </div>
//       <div className="bg-black2 text-center p-6 rounded-lg  w-full max-w-[41%] bg-zinc-800/60">
//         <h1 className="text-[26px] font-bold text-whit8 mb-4 frank">
//           Thank you for signing up!
//         </h1>
//         <h1 className="text-[18px] font-light text-white/90 mb-6">
//           To complete your registration, please click the button below to verify
//           your email address.
//         </h1>
//         <button
//           type="button"
//           className="bg-lime1 text-sm w-fit text-black font-semibold px-5 py-2 rounded-md hover:bg-white transition-all duration-300"
//           disabled={isVerifying}
//           onClick={handleSubmit}
//         >
//           {isVerifying ? "Verifying..." : "Verify Email Address"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default VerifyEmail;

import { useState } from "react";
import axiosInstance from "../api/axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import logo from "../assets/logo.png";
import "react-toastify/dist/ReactToastify.css"; // Ensure this is imported somewhere
import SEO from "../components/SEO";

const VerifyEmail = () => {
  const { uidb64, token } = useParams();
  const navigate = useNavigate();
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = async () => {
    setIsVerifying(true);
    try {
      const response = await axiosInstance.get(
        `/auth/verify-email/${uidb64}/${token}`
      );
      toast.success(
        "Your email has been successfully verified! You can now proceed with using your account.",
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "colored",
        }
      );
      navigate("/thankyou");
    } catch (error) {
      console.error("Error email verification:", error);
      const errorMessage =
        error?.response?.data?.error ||
        "Failed to verify email. Please try again later.";
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
      navigate("/login");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-white">
      <SEO
        title="Verify Your Email | Complete Your Registration"
        description="Confirm your email address to complete your registration and access all features of your account. Click the button below to verify your email."
        keywords="Email verification, Verify email, Account activation, Confirm email, Registration verification, Secure account"
      />
      <ToastContainer /> {/* Add ToastContainer to display toasts properly */}
      <div className="w-auto h-[90px] my-6 mx-auto -mt-4">
        <img src={logo} alt="" className="w-full h-full object-contain" />
      </div>
      <div className="bg-black2 text-center p-6 rounded-lg w-full max-w-[41%] bg-green/20 border">
        <h1 className="text-[26px] font-bold text-black1/90 mb-4 frank">
          Verify your email address!
        </h1>
        <h1 className="text-[18px] font-light text-lightgray mb-6">
          To complete your registration, please click the button below to verify
          your email address.
        </h1>
        <button
          type="button"
          className="bg-green text-sm w-fit text-white font-semibold px-5 py-2 rounded-md hover:bg-green2 transition-all duration-300"
          disabled={isVerifying}
          onClick={handleSubmit}
        >
          {isVerifying ? "Verifying..." : "Verify Email Address"}
        </button>
      </div>
    </div>
  );
};

export default VerifyEmail;
