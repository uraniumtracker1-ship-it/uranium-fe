import { useState } from "react";
import Navbar from "../components/Navbar";
import NewsVideoFilter from "../components/NewsVideoFilter";
import NewsVideoMainSec from "../components/NewsVideoMainSec";
import Footer from "../components/Footer";
import { NewsVideoContext } from "../context/NewsVideoContext";
import { useContext } from "react";
import Loader from "../components/Loader";
const NewsVideo = () => {
  const { data, loading, error } = useContext(NewsVideoContext);
  console.log(data);
  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  const [filters, setFilters] = useState({
    all: true, // Set all to true initially
    featured: false,
    company: false,
    podcasts: false,
    education: false,
  });

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div>
      <Navbar />

      {/* news video sec  */}
      <section className="py-10 px-6 md:px-20 mx-auto w-full flex justify-between relative">
        <NewsVideoFilter onApplyFilters={handleApplyFilters} />
        <div className="sidenav-animation w-full md:w-[78%] mt-[4.2rem] md:ml-[24%] overflow-y-auto -mb-3">
          <NewsVideoMainSec filters={filters} newsVideoData={data} />
        </div>
      </section>

      {/* footer  */}
      <Footer />
    </div>
  );
};

export default NewsVideo;
