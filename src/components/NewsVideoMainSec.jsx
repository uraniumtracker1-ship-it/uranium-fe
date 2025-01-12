import NewsVideoCompanyNews from "./NewsVideoCompanyNews";
import NewsVideoEducation from "./NewsVideoEducation";
import NewsVideoFeatured from "./NewsVideoFeatured";
import NewsVideoPodcasts from "./NewsVideoPodcasts";

const NewsVideoMainSec = ({ filters, newsVideoData }) => {
  // Filter the videos based on their category
  // const featuredVideos = newsVideoData.filter(
  //   (video) => video.video_category === "featured"
  // );
  // const companyVideos = newsVideoData.filter(
  //   (video) => video.video_category === "Company videos"
  // );
  // const podcastVideos = newsVideoData.filter(
  //   (video) => video.video_category === "Podcasts"
  // );
  // const educationVideos = newsVideoData.filter(
  //   (video) => video.video_category === "Education"
  // );
  const featuredVideos = newsVideoData.filter(
    (video) => video.video_category?.toLowerCase() === "featured"
  );

  const companyVideos = newsVideoData.filter(
    (video) => video.video_category?.toLowerCase() === "company videos"
  );

  const podcastVideos = newsVideoData.filter(
    (video) => video.video_category?.toLowerCase() === "podcasts"
  );

  const educationVideos = newsVideoData.filter(
    (video) => video.video_category?.toLowerCase() === "education"
  );

  return (
    <>
      {/* Show all videos if "all" is selected */}
      {filters === "all" && (
        <>
          <NewsVideoFeatured videos={featuredVideos} />
          <NewsVideoCompanyNews videos={companyVideos} />
          <NewsVideoPodcasts videos={podcastVideos} />
          <NewsVideoEducation videos={educationVideos} />
        </>
      )}

      {/* Conditionally render the category-specific videos based on the selected tab */}
      {filters === "featured" && <NewsVideoFeatured videos={featuredVideos} />}
      {filters === "company" && <NewsVideoCompanyNews videos={companyVideos} />}
      {filters === "podcasts" && <NewsVideoPodcasts videos={podcastVideos} />}
      {filters === "education" && (
        <NewsVideoEducation videos={educationVideos} />
      )}
    </>
  );
};

export default NewsVideoMainSec;
