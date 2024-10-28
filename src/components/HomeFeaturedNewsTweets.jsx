import HomeFeaturedNews from "./HomeFeaturedNews";
import HomeTweets from "./HomeTweets";

const HomeFeaturedNewsTweets = () => {
  return (
    <div className="md:pt-24 md:pb-20 md:px-20 px-6 py-16 bg-black1 overflow-x-hidden">
      <div className="flex flex-col">
        <HomeFeaturedNews />
        {/* <HomeTweets /> */}
      </div>
    </div>
  );
};

export default HomeFeaturedNewsTweets;
