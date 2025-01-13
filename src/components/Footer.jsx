import img from "../assets/news-mobile2.png";
import Footer2 from "./Footer2";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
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
                looking for the next big opportunity in uranium. We&#39;re here
                to help. Sign up to receive our best insights and updates every
                week.
              </p>

              {/* Email Subscription Form */}

              <Link
                to="/signup"
                className={`px-5 py-2 w-fit rounded-r-sm bg-green transition-all duration-300 ease-in-out hover:bg-green2 text-white font-medium frank text-[14px] `}
              >
                Sign Up For Free
              </Link>

              {/* Privacy Policy Text */}
              <p className="w-full md:w-[90%] text-xs sm:text-[13px] md:text-sm mt-7 text-black1/70 font-normal">
                By entering your email, you will begin receiving occasional
                marketing messages. You can unsubscribe at any time.{" "}
                <a href="#" className="underline">
                  Privacy policy
                </a>
                .
              </p>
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
      <Footer2 />
    </>
  );
};

export default Footer;
