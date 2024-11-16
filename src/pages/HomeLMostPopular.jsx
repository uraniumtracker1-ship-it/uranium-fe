// import React from "react";
// import { Link } from "react-router-dom";

// const popularItems = [
//   {
//     id: 1,
//     title:
//       "2025 NFL mock draft: How many QBs crack the top 10? Is Travis Hunter worth the No. 1 pick?",
//     image:
//       "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAKlBMVEX09PTMzMz39/fe3t7JycnPz8/j4+PT09Ps7OzX19fx8fHa2trp6enm5uYqz2W0AAABhElEQVR4nO3Y646CMBBAYVoKvSDv/7pbCgq4KCVZZ8zmfP7xlnAcQkGaBgAAAAAAAAAAAACA/8ZeINXU+65a7EWSbHTmAhcFhmX73OSq5e+OAlXRGN9X64yJn29qvDFt9W+3rUxU/OooG24hneRJRyU/HVz9+yrhqGDKyuDe70rhqGFZrVz4oqjHCjrsR/X0SjQqPKL2K7a9mbB5QzYqHUflJtdtDknh3efv57Zx11Ra11kJR43zqJzfNc3vdUkpyo7ltOzT+skyp+2spBdPG/qh3e+79XrlPivtc99mTuuslKM2cyrmY1A36mlO96VeJcq284L+PKcyq6ATZVvnYnM0pzKrpBGVm/KmB3s0J62o0jRVHc5JJ2ppek0h6rRJIcr2J0kKUedzUohKFf/dxaMCUUT9cVQTKmhfurwgFTXfCpofZbvLM7t/sTyEooZ8pdRW6379hf6Ecul06fbi7eNNuWpwF+7EOicwqMkYfbUoMafiG2/uAwAAAAAAAAAAAAAg5gdNPhIZchhiJQAAAABJRU5ErkJggg==", // Replace with actual image URLs
//   },
//   {
//     id: 2,
//     title:
//       "NFL midseason predictions for every team: Kirk Cousins wins comeback award; NFC East champ is...?",
//     image:
//       "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAKlBMVEX09PTMzMz39/fe3t7JycnPz8/j4+PT09Ps7OzX19fx8fHa2trp6enm5uYqz2W0AAABhElEQVR4nO3Y646CMBBAYVoKvSDv/7pbCgq4KCVZZ8zmfP7xlnAcQkGaBgAAAAAAAAAAAACA/8ZeINXU+65a7EWSbHTmAhcFhmX73OSq5e+OAlXRGN9X64yJn29qvDFt9W+3rUxU/OooG24hneRJRyU/HVz9+yrhqGDKyuDe70rhqGFZrVz4oqjHCjrsR/X0SjQqPKL2K7a9mbB5QzYqHUflJtdtDknh3efv57Zx11Ra11kJR43zqJzfNc3vdUkpyo7ltOzT+skyp+2spBdPG/qh3e+79XrlPivtc99mTuuslKM2cyrmY1A36mlO96VeJcq284L+PKcyq6ATZVvnYnM0pzKrpBGVm/KmB3s0J62o0jRVHc5JJ2ppek0h6rRJIcr2J0kKUedzUohKFf/dxaMCUUT9cVQTKmhfurwgFTXfCpofZbvLM7t/sTyEooZ8pdRW6379hf6Ecul06fbi7eNNuWpwF+7EOicwqMkYfbUoMafiG2/uAwAAAAAAAAAAAAAg5gdNPhIZchhiJQAAAABJRU5ErkJggg==",
//   },
//   {
//     id: 3,
//     title:
//       "MLB front office check-in: Key offseason needs and goals for all 30 teams",
//     image:
//       "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAKlBMVEX09PTMzMz39/fe3t7JycnPz8/j4+PT09Ps7OzX19fx8fHa2trp6enm5uYqz2W0AAABhElEQVR4nO3Y646CMBBAYVoKvSDv/7pbCgq4KCVZZ8zmfP7xlnAcQkGaBgAAAAAAAAAAAACA/8ZeINXU+65a7EWSbHTmAhcFhmX73OSq5e+OAlXRGN9X64yJn29qvDFt9W+3rUxU/OooG24hneRJRyU/HVz9+yrhqGDKyuDe70rhqGFZrVz4oqjHCjrsR/X0SjQqPKL2K7a9mbB5QzYqHUflJtdtDknh3efv57Zx11Ra11kJR43zqJzfNc3vdUkpyo7ltOzT+skyp+2spBdPG/qh3e+79XrlPivtc99mTuuslKM2cyrmY1A36mlO96VeJcq284L+PKcyq6ATZVvnYnM0pzKrpBGVm/KmB3s0J62o0jRVHc5JJ2ppek0h6rRJIcr2J0kKUedzUohKFf/dxaMCUUT9cVQTKmhfurwgFTXfCpofZbvLM7t/sTyEooZ8pdRW6379hf6Ecul06fbi7eNNuWpwF+7EOicwqMkYfbUoMafiG2/uAwAAAAAAAAAAAAAg5gdNPhIZchhiJQAAAABJRU5ErkJggg==",
//   },
//   {
//     id: 4,
//     title:
//       "2024-25 MLB Top 40 Free Agent Big Board: Welcome to the Juan Soto sweepstakes",
//     image:
//       "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAKlBMVEX09PTMzMz39/fe3t7JycnPz8/j4+PT09Ps7OzX19fx8fHa2trp6enm5uYqz2W0AAABhElEQVR4nO3Y646CMBBAYVoKvSDv/7pbCgq4KCVZZ8zmfP7xlnAcQkGaBgAAAAAAAAAAAACA/8ZeINXU+65a7EWSbHTmAhcFhmX73OSq5e+OAlXRGN9X64yJn29qvDFt9W+3rUxU/OooG24hneRJRyU/HVz9+yrhqGDKyuDe70rhqGFZrVz4oqjHCjrsR/X0SjQqPKL2K7a9mbB5QzYqHUflJtdtDknh3efv57Zx11Ra11kJR43zqJzfNc3vdUkpyo7ltOzT+skyp+2spBdPG/qh3e+79XrlPivtc99mTuuslKM2cyrmY1A36mlO96VeJcq284L+PKcyq6ATZVvnYnM0pzKrpBGVm/KmB3s0J62o0jRVHc5JJ2ppek0h6rRJIcr2J0kKUedzUohKFf/dxaMCUUT9cVQTKmhfurwgFTXfCpofZbvLM7t/sTyEooZ8pdRW6379hf6Ecul06fbi7eNNuWpwF+7EOicwqMkYfbUoMafiG2/uAwAAAAAAAAAAAAAg5gdNPhIZchhiJQAAAABJRU5ErkJggg==",
//   },
//   {
//     id: 5,
//     title:
//       "Why letting Paul George walk, and saying no to the Warriors, made sense for the Clippers",
//     image:
//       "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAKlBMVEX09PTMzMz39/fe3t7JycnPz8/j4+PT09Ps7OzX19fx8fHa2trp6enm5uYqz2W0AAABhElEQVR4nO3Y646CMBBAYVoKvSDv/7pbCgq4KCVZZ8zmfP7xlnAcQkGaBgAAAAAAAAAAAACA/8ZeINXU+65a7EWSbHTmAhcFhmX73OSq5e+OAlXRGN9X64yJn29qvDFt9W+3rUxU/OooG24hneRJRyU/HVz9+yrhqGDKyuDe70rhqGFZrVz4oqjHCjrsR/X0SjQqPKL2K7a9mbB5QzYqHUflJtdtDknh3efv57Zx11Ra11kJR43zqJzfNc3vdUkpyo7ltOzT+skyp+2spBdPG/qh3e+79XrlPivtc99mTuuslKM2cyrmY1A36mlO96VeJcq284L+PKcyq6ATZVvnYnM0pzKrpBGVm/KmB3s0J62o0jRVHc5JJ2ppek0h6rRJIcr2J0kKUedzUohKFf/dxaMCUUT9cVQTKmhfurwgFTXfCpofZbvLM7t/sTyEooZ8pdRW6379hf6Ecul06fbi7eNNuWpwF+7EOicwqMkYfbUoMafiG2/uAwAAAAAAAAAAAAAg5gdNPhIZchhiJQAAAABJRU5ErkJggg==",
//   },
//   {
//     id: 6,
//     title:
//       "Fantasy football rankings Week 10: Sleepers, projections, starts, Daniel Jones, Jauan Jennings and more",
//     image:
//       "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAKlBMVEX09PTMzMz39/fe3t7JycnPz8/j4+PT09Ps7OzX19fx8fHa2trp6enm5uYqz2W0AAABhElEQVR4nO3Y646CMBBAYVoKvSDv/7pbCgq4KCVZZ8zmfP7xlnAcQkGaBgAAAAAAAAAAAACA/8ZeINXU+65a7EWSbHTmAhcFhmX73OSq5e+OAlXRGN9X64yJn29qvDFt9W+3rUxU/OooG24hneRJRyU/HVz9+yrhqGDKyuDe70rhqGFZrVz4oqjHCjrsR/X0SjQqPKL2K7a9mbB5QzYqHUflJtdtDknh3efv57Zx11Ra11kJR43zqJzfNc3vdUkpyo7ltOzT+skyp+2spBdPG/qh3e+79XrlPivtc99mTuuslKM2cyrmY1A36mlO96VeJcq284L+PKcyq6ATZVvnYnM0pzKrpBGVm/KmB3s0J62o0jRVHc5JJ2ppek0h6rRJIcr2J0kKUedzUohKFf/dxaMCUUT9cVQTKmhfurwgFTXfCpofZbvLM7t/sTyEooZ8pdRW6379hf6Ecul06fbi7eNNuWpwF+7EOicwqMkYfbUoMafiG2/uAwAAAAAAAAAAAAAg5gdNPhIZchhiJQAAAABJRU5ErkJggg==",
//   },
//   {
//     id: 7,
//     title:
//       "Jayden Daniels, Brock Bowers lead 2024 NFL midseason All-Rookie team. Who else made the cut?",
//     image:
//       "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAKlBMVEX09PTMzMz39/fe3t7JycnPz8/j4+PT09Ps7OzX19fx8fHa2trp6enm5uYqz2W0AAABhElEQVR4nO3Y646CMBBAYVoKvSDv/7pbCgq4KCVZZ8zmfP7xlnAcQkGaBgAAAAAAAAAAAACA/8ZeINXU+65a7EWSbHTmAhcFhmX73OSq5e+OAlXRGN9X64yJn29qvDFt9W+3rUxU/OooG24hneRJRyU/HVz9+yrhqGDKyuDe70rhqGFZrVz4oqjHCjrsR/X0SjQqPKL2K7a9mbB5QzYqHUflJtdtDknh3efv57Zx11Ra11kJR43zqJzfNc3vdUkpyo7ltOzT+skyp+2spBdPG/qh3e+79XrlPivtc99mTuuslKM2cyrmY1A36mlO96VeJcq284L+PKcyq6ATZVvnYnM0pzKrpBGVm/KmB3s0J62o0jRVHc5JJ2ppek0h6rRJIcr2J0kKUedzUohKFf/dxaMCUUT9cVQTKmhfurwgFTXfCpofZbvLM7t/sTyEooZ8pdRW6379hf6Ecul06fbi7eNNuWpwF+7EOicwqMkYfbUoMafiG2/uAwAAAAAAAAAAAAAg5gdNPhIZchhiJQAAAABJRU5ErkJggg==",
//   },
//   {
//     id: 8,
//     title:
//       "NFL Coach of the Year, MVP and biggest surprises (and disappointments) at midseason",
//     image:
//       "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAKlBMVEX09PTMzMz39/fe3t7JycnPz8/j4+PT09Ps7OzX19fx8fHa2trp6enm5uYqz2W0AAABhElEQVR4nO3Y646CMBBAYVoKvSDv/7pbCgq4KCVZZ8zmfP7xlnAcQkGaBgAAAAAAAAAAAACA/8ZeINXU+65a7EWSbHTmAhcFhmX73OSq5e+OAlXRGN9X64yJn29qvDFt9W+3rUxU/OooG24hneRJRyU/HVz9+yrhqGDKyuDe70rhqGFZrVz4oqjHCjrsR/X0SjQqPKL2K7a9mbB5QzYqHUflJtdtDknh3efv57Zx11Ra11kJR43zqJzfNc3vdUkpyo7ltOzT+skyp+2spBdPG/qh3e+79XrlPivtc99mTuuslKM2cyrmY1A36mlO96VeJcq284L+PKcyq6ATZVvnYnM0pzKrpBGVm/KmB3s0J62o0jRVHc5JJ2ppek0h6rRJIcr2J0kKUedzUohKFf/dxaMCUUT9cVQTKmhfurwgFTXfCpofZbvLM7t/sTyEooZ8pdRW6379hf6Ecul06fbi7eNNuWpwF+7EOicwqMkYfbUoMafiG2/uAwAAAAAAAAAAAAAg5gdNPhIZchhiJQAAAABJRU5ErkJggg==",
//   },
// ];

// const HomeLMostPopular = () => {
//   return (
//     <div className="">
//       <h2 className="text-xl font-bold text-black1/80 border- border-gray-300 pb-2 mb-4">
//         Most Popular
//       </h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {popularItems.map((item, index) => (
//           <Link key={item.id} className="flex items-start space-x-4 group">
//             <span className="text-3xl font-bold text-black1/30 group-hover:text-green/80">
//               {index + 1}
//             </span>
//             <div className="flex gap-2 border-b border-gray-300 pb-4">
//               <h3 className="text-[14.5px] group-hover:underline transition-all duration-200 font-medium text-lightgray mb-1">
//                 {item.title}
//               </h3>
//               <img
//                 src={item.image}
//                 alt="popular"
//                 className="w-20 h-16 object-cover group-hover:opacity-70 bg-black1"
//               />
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default HomeLMostPopular;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HomeLMostPopular = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    // Fetching news articles from the API
    const fetchNews = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/news-articles/?limit=30"
        );
        const data = await response.json();
        // Slice to get news starting from 6th item and limit to 8 items
        setNews(data.slice(5, 13));
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="mb-14 md:mb-10">
      <h2 className="text-xl font-bold text-black1/80 border-b border-gray-300 pb-2 mb-4">
        Most Popular
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {news.map((item, index) => (
          <Link
            to={`/news/${item.site_name}/${item.id}`}
            key={item.id}
            className="flex group w-full border-b border-gray-300 pb-4"
          >
            {/* Number vertically aligned */}
            <div className="flex flex-col items-center justify-start mr-4">
              <span className="text-3xl font-bold text-black1/30 group-hover:text-green/80">
                {index + 1}
              </span>
            </div>
            {/* Title and Image */}
            <div className="flex-1 flex">
              {/* Title with consistent width */}
              <h3
                className="text-[14.5px] group-hover:underline transition-all duration-200 font-medium  flex-1"
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {item.title}
              </h3>
              {/* Image fixed to the right */}
              <img
                src={item.image_url}
                alt={item.title}
                className="w-20 h-16 object-cover group-hover:opacity-70 bg-black1 ml-4"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomeLMostPopular;
