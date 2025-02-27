import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import NewsVideoMainSec from "../components/NewsVideoMainSec";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import NewsVideoTabs from "../components/NewsVideoTabs";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import axios from "axios"; // Import Axios for API requests
import { VIDEOS } from "../api/uraniumAPI";
import SEO from "../components/SEO";

const NewsVideo = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  // api
  const API_URL = VIDEOS;

  const tabs = [
    { id: "all", label: "All" },
    { id: "featured", label: "Featured" },
    { id: "company", label: "Company" },
    { id: "podcasts", label: "Podcasts" },
    { id: "education", label: "Education" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_URL);
        setData(response.data); // Set the data from the API
      } catch (error) {
        setError(error); // Handle error
      } finally {
        setLoading(false); // Set loading to false after data is fetched
      }
    };

    fetchData();
  }, []); // Empty dependency array to run the effect only once

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <SEO
        title="Uranium Videos | Featured Companies, Podcasts & Educational Content"
        description="Watch expert discussions, company insights, and educational videos on uranium investments, market trends, and nuclear energy developments."
        keywords="Uranium videos, Featured companies, Uranium podcasts, Educational content, Nuclear energy, Market insights, Investment strategies"
        url="https://uranium-light.netlify.app/videos"
      />

      <Navbar />
      <UraniumLiveSpotPrice />
      <div className="w-full mx-auto px-6 md:px-20">
        {/* Tabs Navigation */}
        <NewsVideoTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabs={tabs}
        />
      </div>

      {/* Main Content Section */}
      <section className="py-10 px-6 mb-20 md:px-20 mx-auto w-full flex justify-between relative">
        <div className="w-full">
          <NewsVideoMainSec filters={activeTab} newsVideoData={data} />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NewsVideo;
