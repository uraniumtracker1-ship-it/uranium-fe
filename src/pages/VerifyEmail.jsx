import { useState } from "react";
import axiosInstance from "../api/axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const VerifyEmail = () => {

    const { uidb64, token } = useParams();
    const navigate = useNavigate();
    const [isVerifying, setIsVerifying] = useState(false);

    const handleSubmit = async () => {
        setIsVerifying(true);
        try {
            const response = await axiosInstance.get(`/auth/verify-email/${uidb64}/${token}`);
            toast.success("Your email has been successfully verified! You can now proceed with using your account.", {
                position: "top-right",
                autoClose: 3000,
            });
            navigate("/login");
        } catch (error) {
            console.error("Error email verification:", error);
            const errorMessage = error?.response?.data?.error || "Failed to verify email. Please try again later.";
            toast.error(errorMessage, {
                position: "top-right",
                autoClose: 3000,
            });
            navigate("/login");
        } finally {
            setIsVerifying(false);
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-black1">
            <div className="bg-black2 p-6 rounded-lg  w-full max-w-md">
                <h1 className="text-[28px] font-bold text-white/90 mb-6 frank">
                    Thank you for signing up!
                </h1>
                <h1 className="text-[28px] font-bold text-white/90 mb-6 frank">
                    To complete your registration, please click the button below to verify your email address.
                </h1>
                <button
                    type="button"
                    className="bg-lime1 text-black font-semibold px-4 py-2 rounded-sm hover:bg-white transition-all duration-300 w-full"
                    disabled={isVerifying}
                    onClick={handleSubmit}
                >
                    {isVerifying ? "Verifying..." : "Verify Email Address"}
                </button>
            </div>
        </div>
    );
}

export default VerifyEmail;
