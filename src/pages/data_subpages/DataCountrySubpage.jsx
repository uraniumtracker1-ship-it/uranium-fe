import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import { flags } from "../../datacountryimages"; // Import the flags data
import Footer from "../../components/Footer";
import pdf from "../../../public/data_country_results/World Nuclear Performance Report 2024 - World Nuclear Association.pdf";
import Navbar from "../../components/Navbar";
import SEO from "../../components/SEO";

const countryPageMapping = {
  Argentina: 12,
  Armenia: 13,
  Bangladesh: 13,
  Belarus: 14,
  Belgium: 14,
  Brazil: 15,
  Bulgaria: 15,
  Canada: 16,
  "China (mainland)": 16,
  "Taiwan, China": 17,
  Czechia: 17,
  Egypt: 18,
  Finland: 18,
  France: 19,
  Germany: 19,
  Hungary: 20,
  India: 20,
  Iran: 21,
  Japan: 21,
  Mexico: 22,
  Netherlands: 22,
  Pakistan: 23,
  Romania: 23,
  Russia: 24,
  Slovakia: 24,
  Slovenia: 25,
  "South Africa": 25,
  "South Korea": 26,
  Spain: 26,
  Sweden: 27,
  Switzerland: 27,
  Turkey: 28,
  Ukraine: 28,
  "United Arab Emirates": 29,
  "United Kingdom": 29,
  "United States of America": 30,
  // Add all other countries and their corresponding page numbers
};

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

  const countryName = data.title.split(" - ")[0];
  const flagData = flags.countries.find(
    (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
  );

  // Get the page number for the country
  const pageNumber = countryPageMapping[countryName] || 1; // Default to page 1 if not found

  // Construct the URL for the PDF with the page number
  const pdfUrlWithPage = `${pdf}#page=${pageNumber}`;

  return (
    <>
      <SEO
        title={`${data.title}`}
        description={`Explore detailed nuclear energy statistics and insights for ${countryName}, including power generation, capacity, and operational efficiency.`}
        keywords={`Nuclear energy ${countryName}, ${countryName} nuclear power, Nuclear electricity in ${countryName}, ${countryName} energy statistics, ${countryName} reactor data`}
        path={`/country/${id}`}
      />
      <Navbar />
      <div className="p-6">
        {/* Breadcrumb */}
        <div className="bg-white shadow-lg px-6 mt-20 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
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

        <div className="px-3 md:px-16 mt-40 mb-16">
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
          {/* <p className="text-date my-5">{data.text}</p> */}
          <p className="text-date my-8">
            {data.text.split("\n").map((line, index) => (
              <span key={index}>
                {line}
                <br />
              </span>
            ))}
          </p>

          <a
            href={pdfUrlWithPage}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-[15px] bg-green px-3 py-2 rounded-sm hover:bg-green2"
          >
            View PDF
          </a>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DataCountrySubpage;
