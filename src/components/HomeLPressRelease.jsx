import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loader from "./Loader";
import alternatearticleimg from "../assets/alternatearticleimg.jpg";
import logo from "../assets/logo.png";

const HomeLPressRelease = () => {
  const [pressReleases, setPressReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Fetch data from API
  useEffect(() => {
    const fetchPressReleases = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/press-release/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch press release data");
        }
        const data = await response.json();
        setPressReleases(data);
      } catch (err) {
        console.error("Error fetching press release data:", err);
        setError("Unable to load press release data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPressReleases();
  }, []);

  if (error) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-red-500">
        <h2 className="text-lg font-semibold">{error}</h2>
      </div>
    );
  }

  if (loading) {
    return <Loader />;
  }

  if (!pressReleases || pressReleases.length === 0) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-white">
        <h2 className="text-lg font-semibold">No Press Releases Available</h2>
      </div>
    );
  }

  return (
    <div>
      {/* Heading */}
      <div className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
        <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
          Uranium Company Press Release
        </h2>
        <a
          href="/news/uranium-companies-press-release"
          className="text-green hover:text-green2 text-sm font-bold frank"
        >
          view all &nbsp; &gt;
        </a>
      </div>

      {/* Press Release Layout */}
      <div className="grid grid-cols-1 md:grid-cols-8 gap-6">
        {/* Featured Release on the left, spanning 4 columns */}
        <div className="col-span-4">
          {pressReleases[0] && (
            <div className="overflow-hidden group">
              <Link to={`/news/press-release/${pressReleases[0].id}`}>
                <img
                  src={pressReleases[0].thumbnail || alternatearticleimg}
                  alt={pressReleases[0].title}
                  className="w-full h-[300px] object-cover rounded-md"
                />

                {/* if want to add logo  */}
                {/* <img
                  src={pressReleases[0].thumbnail || logo}
                  alt={pressReleases[0].title}
                  className={`w-full h-[300px] object-cover rounded-md ${
                    !pressReleases[0].thumbnail ? "logo-size" : ""
                  }`}
                /> */}

                <div className="pt-4">
                  {/* <div className="mb-2">
                    <div className="flex flex-wrap gap-x-3 ">
                      {pressReleases[0].tickers.slice(0).map((ticker) => (
                        <div key={ticker}>
                          <span className="bg-green text-[11px] rounded-sm text-white px-2 py-1 ">
                            {ticker.ticker}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div> */}
                  <div className="mb-2">
                    <div className="flex gap-x-3">
                      {pressReleases[0].tickers.length > 0 && (
                        <span className="bg-green text-[11px] rounded-sm text-white px-2 py-1">
                          {pressReleases[0].tickers[0].ticker}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-[18px] font-medium leading-tight mb-2 frank group-hover:underline">
                    {pressReleases[0].title}
                  </h3>
                  <div className="text-[14px] text-black1/60 space-x-2 frank">
                    <span>{formatDate(pressReleases[0].date)}</span>
                    <span>|</span>
                    <span>{pressReleases[0].publisher}</span>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Vertical List of Smaller Press Releases on the right, spanning 4 columns */}
        <div className="col-span-4 space-y-3">
          {pressReleases.slice(1, 5).map((release) => (
            <div
              key={release.id}
              className="flex items-center overflow-hidden group"
            >
              <Link to={`/news/press-release/${release.id}`} className="flex">
                <div className="">
                  {/* <div className="mb-2">
                    <div className="flex flex-wrap gap-x-3 ">
                      {release.tickers.slice(0, 5).map((ticker) => (
                        <div key={ticker}>
                          <span className="bg-green text-[11px] rounded-sm text-white px-2 py-1 ">
                            {ticker.ticker}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div> */}
                  <div className="mb-2">
                    <div className="flex gap-x-3">
                      {release.tickers.length > 0 && (
                        <span className="bg-green text-[11px] rounded-sm text-white px-2 py-1">
                          {release.tickers[0].ticker}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-[15px] leading-tight mb-1 frank font-medium group-hover:underline">
                    {release.title.length > 90
                      ? `${release.title.slice(0, 90)}...`
                      : release.title}
                  </h3>
                  <div className="text-[12px] text-black1/60 frank">
                    {formatDate(release.date)}
                    <div className="border-b border-gray-300 pt-4"></div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeLPressRelease;
