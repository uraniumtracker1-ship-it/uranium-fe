import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

const SubstackPage = () => {
  const { id } = useParams(); // Get the id from URL
  const [substackItem, setSubstackItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubstackItems = async () => {
      try {
        const response = await fetch(
          `https://web-production-d96b.up.railway.app/api/substack-data/`
        );
        const data = await response.json();
        const foundItem = data.find((item) => item.id === id);

        if (foundItem) {
          setSubstackItem(foundItem);
        } else {
          setSubstackItem(null);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching substack items:", error);
        setLoading(false);
      }
    };

    fetchSubstackItems();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!substackItem) {
    return (
      <div className="text-black1 text-center py-10">No substack found</div>
    );
  }

  return (
    <div className="bg-white">
      <Navbar />
      {/* Content Section */}
      <div className="bg-white min-h-screen mt-[120px] sec-1 w-full md:w-[82%] mx-auto">
        <div className="flex flex-col md:flex-row px-6 md:px-20 mt-6 space-y-6 md:space-y-0 md:space-x-14">
          {/* Left Side */}
          <div className="flex-1 space-y-4 md:mb-24 mt-5">
            {/* Header Info */}
            <div className="pb-4 flex-1 space-y-4">
              {/* <p className="px-3 py-1 bg-lime-200 w-fit text-black1 font-semibold uppercase text-[13px]">
                {substackItem.category}
              </p> */}
              <h1 className="text-[25px] sm:text-[30px] font-bold leading-[34px] sm:leading-[40px] text-black1">
                {substackItem.title}
              </h1>
            </div>
            <hr className="border-gray-300" />
            <div className="py-4">
              {/* <div className="flex justify-start items-start">
                <img
                  className="w-fit h-[450px] object-contain"
                  src={substackItem.image_url}
                  alt="Substack"
                />
              </div> */}
              <div
                className="text-[17.5px] text-lightgray font-normal  mt-7 space-y-4 "
                dangerouslySetInnerHTML={{
                  __html: substackItem.content.replace(/\n/g, "<br />"),
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SubstackPage;
