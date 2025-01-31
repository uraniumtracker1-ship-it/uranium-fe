import { Link } from "react-router-dom";

const HomeLAdvertis = () => {
  return (
    <div className="bg-gradient-to-br from-green2 to-green rounded-lg p-4 lg:p-6 mt-4">
      <h2 className="text-white text-2xl lg:text-3xl font-semibold frank text-center">
        Receive our{" "}
        <span className="text-yellow-300">Free Daily Newsletter</span>{" "}
      </h2>

      <div className="mt-6 flex">
        <Link
          to="/signup"
          className={`px-5 md:px-2 lg:px-5 py-3 w-fit mx-auto text-center rounded-md bg-white transition-all duration-300 ease-in-out hover:bg-white/90 text-green2 font-semibold frank text-sm lg:text-[15px] `}
        >
          Subscribe Now
        </Link>
      </div>
    </div>
  );
};

export default HomeLAdvertis;
