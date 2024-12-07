import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import { flags } from "../../datacountryimages"; // Import the flags data
import Footer from "../../components/Footer";
// import pdf from "../../../public/featured_pdfs/" 

const DataCountrySubpage = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/country-tab-data"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        const selectedCountry = result.find((item) => item.id === id);
        setData(selectedCountry);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <p>
        <Loader />
      </p>
    );
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!data) {
    return <p>No data found</p>;
  }

  // Extract the country name and find the corresponding flag
  const countryName = data.title.split(" - ")[0];
  const flagData = flags.countries.find(
    (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
  );

  return (
    <>
      <div className="p-6">
        {/* Breadcrumb */}
        <div className="bg-white shadow-lg px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
          <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-lightgray lato tracking-[0.3px]">
            <li>
              <a
                className="hover:text-green2 font-medium transition-all duration-200"
                href="/data"
              >
                Data
              </a>
            </li>
            <span> &gt; </span>
            <li>
              <a
                className="hover:text-green2 font-medium transition-all duration-200"
                href="/data#country"
              >
                Country Results
              </a>
            </li>
            <span> &gt; </span>
            <li>
              <a
                className="hover:text-green2 font-medium transition-all duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                {data.title}
              </a>
            </li>
          </ul>
        </div>

        <div className="px-3 md:px-16 mt-24 mb-16">
          {/* Flag image */}
          {flagData ? (
            <img
              src={flagData.img}
              alt={countryName}
              className="w-36 h-24 object-cover mb-4 rounded-sm border"
            />
          ) : (
            <p className="text-gray-500 text-sm mb-4">Flag not available</p>
          )}

          {/* Title and content */}
          <h1 className="text-3xl frank font-bold mt-5">{data.title}</h1>
          <p className="text-date mt-">{data.text}</p>
          <div className="mt-5 mb-10">
            {data.article_content.map((content, index) => (
              <p key={index} className="mb-4">
                {content}
              </p>
            ))}
          </div>
          <a
            href={data.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-[15px] bg-green px-3 py-2 rounded-sm hover:bg-green2"
          >
            Download PDF
          </a>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DataCountrySubpage;
