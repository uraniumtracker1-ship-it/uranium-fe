import NewsVideoCompanyNews from "./NewsVideoCompanyNews";
import NewsVideoEducation from "./NewsVideoEducation";
import NewsVideoFeatured from "./NewsVideoFeatured";
import NewsVideoPodcasts from "./NewsVideoPodcasts";

const NewsVideoMainSec = ({ filters, newsVideoData }) => {
  // Filter the videos based on their category
  const featuredVideos = newsVideoData.filter(
    (video) => video.video_category === "Featured"
  );
  const companyVideos = newsVideoData.filter(
    (video) => video.video_category === "Uranium Company videos"
  );
  const podcastVideos = newsVideoData.filter(
    (video) => video.video_category === "Podcasts"
  );
  const educationVideos = newsVideoData.filter(
    (video) => video.video_category === "Education"
  );

  return (
    <>
      {/* Conditionally render each component based on the selected filter */}
      {(filters.all || filters.featured) && (
        <NewsVideoFeatured videos={featuredVideos} />
      )}
      {/* {(filters.all || filters.company) && <NewsVideoFeatured videos={featuredVideos} />} */}
      {(filters.all || filters.company) && (
        <NewsVideoCompanyNews videos={companyVideos} />
      )}
      {(filters.all || filters.podcasts) && (
        <NewsVideoPodcasts videos={podcastVideos} />
      )}
      {(filters.all || filters.education) && (
        <NewsVideoEducation videos={educationVideos} />
      )}
    </>
  );
};

export default NewsVideoMainSec;
