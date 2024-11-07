// import React, { useState, useEffect } from "react";
// import {
//   Cast,
//   Newspaper,
//   ChartCandlestick,
//   Users,
//   BadgeDollarSign,
//   Activity,
// } from "lucide-react";

// const features = [
//   {
//     icon: <Newspaper className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
//     title: "Uranium News",
//     description:
//       "The latest Uranium and Nuclear news, Company press releases and stock news.",
//   },
//   {
//     icon: <Cast className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
//     title: "Uranium Stock Screener",
//     description:
//       "Identify and filter uranium-focused companies based on key factors, financial metrics, and market performance.",
//   },
//   {
//     icon: <ChartCandlestick className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
//     title: "ETF Holdings and SPUT Tracker",
//     description:
//       "View up to date holdings and return profiles for Uranium ETFs and track daily SPUT Uranium purchases and valuation metrics",
//   },
//   {
//     icon: <BadgeDollarSign className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
//     title: "Insider Transactions",
//     description:
//       "Track insider transactions in the Uranium space to gain valuable insights each Uranium company",
//   },
//   {
//     icon: <Activity className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
//     title: "Uranium Data",
//     description:
//       "Data and insights into the supply and demand imbalances of uranium.",
//   },
//   {
//     icon: <Users className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
//     title: "Uranium Community",
//     description:
//       "A dedicated space for Uranium investors, enthusiasts, and industry professionals to connect, share insights, and discuss the latest trends",
//   },
// ];

// const Card = ({ icon, title, description, progress }) => (
//   <div className="flex-shrink-0 w-64 md:w-72 md:p-6 md:py-9 p-4 py-7 border border-white/10 rounded-lg mx-4 relative overflow-hidden">
//     <div className="border-[3px] border-white/10 bg-lime1/10 rounded-full p-3 md:p-4 md:w-16 md:h-16 w-14 h-14 flex items-center justify-center mb-5">
//       {icon}
//     </div>
//     <h3 className="text-white frank text-[18px] md:text-[21px] font-semibold mb-4">
//       {title}
//     </h3>
//     <p className="text-white/50 font-light text-[13px] md:text-[14.4px]">
//       {description}
//     </p>
//     <div className="absolute bottom-0 left-0 w-full h-[2px] md:h-[3px] bg-zinc-900/90">
//       <div
//         className="h-full bg-lime2 transition-all duration-300 ease-in-out"
//         style={{ width: `${progress}%` }}
//       />
//     </div>
//   </div>
// );

// const HomeCardCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [progress, setProgress] = useState(0);

//   // Create an extended array that includes copies of the first few items at the end
//   const extendedFeatures = [...features, ...features.slice(0, 3)];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setProgress((prev) => {
//         if (prev >= 100) {
//           setCurrentIndex((current) => {
//             // When we reach the end of the original items, quickly reset to the start
//             if (current === features.length - 1) {
//               setTimeout(() => {
//                 // Remove the transition temporarily
//                 document.querySelector(".carousel-container").style.transition =
//                   "none";
//                 setCurrentIndex(0);
//                 // Force a reflow
//                 document.querySelector(".carousel-container").offsetHeight;
//                 // Restore the transition
//                 document.querySelector(".carousel-container").style.transition =
//                   "transform 500ms ease-in-out";
//               }, 500);
//             }
//             return (current + 1) % features.length;
//           });
//           return 0;
//         }
//         return prev + 1;
//       });
//     }, 30);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="w-full py-16 md:py-28 mt-10 md:mt-20">
//       <div className="max-w-7xl mx-auto px-4">
//         <h2 className="mx-auto w-[80%] text-2xl md:text-4xl frank font-bold text-center text-white mb-3">
//           Why Choose <span className="text-lime2">Uranium Tracker</span>
//         </h2>
//         <p className="mb-16 text-white/70 text-[15px] text-center font-[400]">
//           {" "}
//           Uranium Tracker Is Your Number One Source For complete Uranium and
//           Nuclear Information
//         </p>

//         <div className="overflow-hidden">
//           <div
//             className="flex transition-transform duration-500 ease-in-out carousel-container"
//             style={{
//               transform: `translateX(-${currentIndex * 288}px)`,
//             }}
//           >
//             {extendedFeatures.map((feature, index) => (
//               <Card
//                 key={index}
//                 {...feature}
//                 progress={
//                   index === currentIndex
//                     ? progress
//                     : index < currentIndex
//                     ? 100
//                     : 0
//                 }
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeCardCarousel;

import React, { useState, useEffect } from "react";
import {
  Cast,
  Newspaper,
  ChartCandlestick,
  Users,
  BadgeDollarSign,
  Activity,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: <Newspaper className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
    title: "Uranium News",
    description:
      "The latest Uranium and Nuclear news, Company press releases and stock news.",
    path: "/news",
  },
  {
    icon: <Cast className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
    title: "Uranium Stock Screener",
    description:
      "Identify and filter uranium-focused companies based on key factors, financial metrics, and market performance.",
    path: "/investments?tab=investment",
  },
  {
    icon: <ChartCandlestick className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
    title: "ETF Holdings and SPUT Tracker",
    description:
      "View up to date holdings and return profiles for Uranium ETFs and track daily SPUT Uranium purchases and valuation metrics",
    path: "/investments?tab=etf",
  },
  {
    icon: <BadgeDollarSign className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
    title: "Insider Transactions",
    description:
      "Track insider transactions in the Uranium space to gain valuable insights each Uranium company",
    path: "/investments?tab=insiderTransactions",
  },
  {
    icon: <Activity className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
    title: "Uranium Data",
    description:
      "Data and insights into the supply and demand imbalances of uranium.",
    path: "/data",
  },
  {
    icon: <Users className="w-6 h-6 md:w-8 md:h-8 text-lime2" />,
    title: "Uranium Community",
    description:
      "A dedicated space for Uranium investors, enthusiasts, and industry professionals to connect, share insights, and discuss the latest trends",
    path: "/forum",
  },
];

const Card = ({ icon, title, description, progress, path }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(path);
  };

  return (
    <div
      onClick={handleClick}
      className="flex-shrink-0 w-64 md:w-72 md:p-6 md:py-9 p-4 py-7 border border-white/10 rounded-lg mx-4 relative overflow-hidden cursor-pointer"
    >
      <div className="border-[3px] border-white/10 bg-lime1/10 rounded-full p-3 md:p-4 md:w-16 md:h-16 w-14 h-14 flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-white frank text-[18px] md:text-[21px] font-semibold mb-4">
        {title}
      </h3>
      <p className="text-white/50 font-light text-[13px] md:text-[14.4px]">
        {description}
      </p>
      <div className="absolute bottom-0 left-0 w-full h-[2px] md:h-[3px] bg-zinc-900/90">
        <div
          className="h-full bg-lime2 transition-all duration-300 ease-in-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

const HomeCardCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const extendedFeatures = [...features, ...features.slice(0, 3)];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((current) => {
            if (current === features.length - 1) {
              setTimeout(() => {
                document.querySelector(".carousel-container").style.transition =
                  "none";
                setCurrentIndex(0);
                document.querySelector(".carousel-container").offsetHeight;
                document.querySelector(".carousel-container").style.transition =
                  "transform 500ms ease-in-out";
              }, 500);
            }
            return (current + 1) % features.length;
          });
          return 0;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-16 md:py-28 mt-10 md:mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="mx-auto w-[80%] text-2xl md:text-4xl frank font-bold text-center text-white mb-3">
          Why Choose <span className="text-lime2">Uranium Tracker</span>
        </h2>
        <p className="mb-16 text-white/70 text-[15px] text-center font-[400]">
          {" "}
          Uranium Tracker Is Your Number One Source For complete Uranium and
          Nuclear Information
        </p>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out carousel-container"
            style={{
              transform: `translateX(-${currentIndex * 288}px)`,
            }}
          >
            {extendedFeatures.map((feature, index) => (
              <Card
                key={index}
                {...feature}
                progress={
                  index === currentIndex
                    ? progress
                    : index < currentIndex
                    ? 100
                    : 0
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCardCarousel;
