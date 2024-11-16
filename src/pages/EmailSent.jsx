import { useState } from "react";
// import { useParams } from "react-router-dom";
import logo from "../assets/logo.png";

const EmailSent = () => {
  //   const { uidb64, token } = useParams();
  const [isOpeningEmail, setIsOpeningEmail] = useState(false);

  const handleOpenEmail = () => {
    setIsOpeningEmail(true);
    // Opens the default email client, such as Gmail in a browser
    window.location.href = "https://mail.google.com/";
    setIsOpeningEmail(false);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-white">
      <div className="w-auto h-[90px] my-6 mx-auto -mt-4">
        <img src={logo} alt="Logo" className="w-full h-full object-contain" />
      </div>
      <div className="bg-black2 text-center p-6 rounded-lg w-full max-w-[41%] bg-green/20 border border-date/10">
        <h1 className="text-[26px] text-black1/90 font-bold text-whit8 mb-4 frank">
          Check your inbox, please!
        </h1>
        <h1 className="text-[18px] font-light text-lightgray mb-6">
          We have already sent out the verification link. Please check and
          confirm it's really you.
        </h1>
        <button
          type="button"
          className="bg-green text-sm w-fit text-white font-semibold px-5 py-2 rounded-md hover:bg-green2 transition-all duration-300"
          disabled={isOpeningEmail}
          onClick={handleOpenEmail}
        >
          {isOpeningEmail ? "Opening..." : "Open Email"}
        </button>
      </div>
    </div>
  );
};

export default EmailSent;
