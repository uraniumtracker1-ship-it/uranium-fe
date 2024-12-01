import { useState, useContext } from "react";
import Navbar from "../components/Navbar";
import NewsVideoMainSec from "../components/NewsVideoMainSec";
import Footer from "../components/Footer";
import { NewsVideoContext } from "../context/NewsVideoContext";
import Loader from "../components/Loader";
import NewsVideoTabs from "../components/NewsVideoTabs"; // Import the new Tabs component
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";

const NewsVideo = () => {
  const { data, loading, error } = useContext(NewsVideoContext);
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "All" },
    { id: "featured", label: "Featured" },
    { id: "company", label: "Company" },
    { id: "podcasts", label: "Podcasts" },
    { id: "education", label: "Education" },
  ];

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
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
