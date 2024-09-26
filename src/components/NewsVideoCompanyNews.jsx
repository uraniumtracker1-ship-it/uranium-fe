import { videoData } from "../videoNewsData";

const NewsVideoCompanyNews = () => {
  return (
    <div className="bg-zinc-800/30 p-8 rounded-md mb-7">
      <h2 className="frank text-[1rem] md:text-[1.25rem] lg:mb-6 font-semibold inter tracking-tight text-white">
        Uranium Company News
      </h2>

      <div className="mt-7 flex  flex-wrap gap-x-6 gap-y-6">
        {videoData.categories.company_news.map((item) => (
          <div key={item.id} className="w-[225px]">
            <div className="w-full h-[150px] mb-3">
              {/* Embed YouTube video */}
              <iframe
                width="100%"
                height="100%"
                src={item.video_url}
                title={item.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="flex gap-x-2 items-center -mt-1">
              <p className="text-[12px] text-white/30">{item.channel}</p>
              <span className="mt-[-2px] text-white/30"> | </span>
              <p className="text-[12px] text-white/30">{item.upload_date}</p>
            </div>
            <h1 className="mt-1 text-[15px] leading-[24px] font-bold text-white/90">
              {item.title}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsVideoCompanyNews;
