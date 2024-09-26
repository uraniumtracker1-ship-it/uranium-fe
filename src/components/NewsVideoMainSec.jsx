import NewsVideoCompanyNews from "./NewsVideoCompanyNews";
import NewsVideoEducation from "./NewsVideoEducation";
import NewsVideoFeatured from "./NewsVideoFeatured";
import NewsVideoPodcasts from "./NewsVideoPodcasts";

const NewsVideoMainSec = ({ filters }) => {
  return (
    <>
      {/* Conditionally render based on filters */}
      {(filters.all || filters.featured) && <NewsVideoFeatured />}
      {(filters.all || filters.company) && <NewsVideoCompanyNews />}
      {(filters.all || filters.podcasts) && <NewsVideoPodcasts />}
      {(filters.all || filters.education) && <NewsVideoEducation />}
    </>
  );
};

export default NewsVideoMainSec;
