const HomeTweets = ({ tweetsData }) => {
  // console.log("tweetsData", tweetsData);

  return (
    <div className="w-full lg:w-[40%] h-full tweets overflow-hidden">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Latest Uranium Tweets
      </h2>

      <div className="flex flex-col gap-y-4 tweet-cards">
        <h4 className="flex justify-end mr-[-4px]">
          <a
            href="#"
            className="text-white/40 lato hover:text-lime1 text-[11px] md:text-[13.4px] flex items-center"
          >
            More Tweets<i className="ri-arrow-right-s-line ml-1 text-lg"></i>
          </a>
        </h4>
      </div>
    </div>
  );
};

export default HomeTweets;
