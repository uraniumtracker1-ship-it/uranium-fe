import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loader from "./Loader";
import { PRESS_RELEASE } from "../api/uraniumAPI";

const HomeLPressRelease = () => {
  const [pressReleases, setPressReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatDate = (dateString) => {
    if (!dateString) return "Unknown Date";
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  const formatDateISO = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toISOString();
  };

  useEffect(() => {
    const fetchPressReleases = async () => {
      try {
        const response = await fetch(PRESS_RELEASE);
        if (!response.ok) {
          throw new Error("Failed to fetch press release data");
        }
        const data = await response.json();
        setPressReleases(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching press release data:", err);
        setError("Unable to load press release data. Please try again later.");
        setPressReleases([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPressReleases();
  }, []);

  if (loading) {
    return (
      <section>
        <header className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
          <div className="h-[18px] bg-gray-200 animate-pulse rounded w-52" />
          <div className="h-[18px] bg-gray-200 animate-pulse rounded w-16" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[0, 1].map((col) => (
            <div key={col} className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col h-[115px] justify-between border-b border-gray-200 last:border-b-0"
                >
                  <div className="mb-2">
                    <div className="h-[22px] bg-gray-200 animate-pulse rounded w-12" />
                  </div>
                  <div>
                    <div className="h-[15px] bg-gray-200 animate-pulse rounded w-full mb-1" />
                    <div className="h-[15px] bg-gray-200 animate-pulse rounded w-3/4" />
                  </div>
                  <div className="flex gap-2 mt-2">
                    <div className="h-[12px] bg-gray-200 animate-pulse rounded w-24" />
                    <div className="h-[12px] bg-gray-200 animate-pulse rounded w-20" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-red-500">
        <h2 className="text-lg font-semibold">{error}</h2>
      </div>
    );
  }

  if (pressReleases.length === 0) {
    return (
      <div className="pb-28 md:mt-5 w-full text-center text-black1/80">
        <h2 className="text-lg font-semibold">No Press Releases Available</h2>
      </div>
    );
  }

  const PressReleaseItem = ({ release, index }) => (
    <article
      className="flex flex-col h-[115px] justify-between overflow-hidden group border-b border-gray-200 last:border-b-0"
      itemScope
      itemType="https://schema.org/NewsArticle"
      data-content-type="press-release"
      data-category="uranium-company"
      data-publish-date={release?.date}
      data-source={release?.publisher}
      role="listitem"
    >
      <Link
        to={`/news/press-release/${release.id}`}
        className="flex flex-col h-full"
        aria-label={`Read press release: ${release?.title || `Press release ${index + 1}`}`}
      >
        <header className="mb-2">
          <div className="flex gap-x-3">
            {release?.tickers && release?.tickers.length > 0 && (
              <span
                className="bg-green text-[11px] rounded-sm text-white px-2 py-1"
                aria-label={`Stock ticker: ${release?.tickers[0].ticker}`}
              >
                {release?.tickers[0].ticker || "N/A"}
              </span>
            )}
          </div>
        </header>

        <h4
          className="text-[15px] leading-tight font-medium group-hover:underline line-clamp-2"
          itemProp="headline"
        >
          {release?.title || "Press Release"}
        </h4>

        <footer className="text-[12px] text-date space-x-2 mt-2">
          <time
            dateTime={formatDateISO(release?.date)}
            itemProp="datePublished"
            aria-label={`Published on ${formatDate(release?.date)}`}
          >
            {formatDate(release?.date)}
          </time>
          <span aria-hidden="true">|</span>
          <span
            itemProp="publisher"
            itemScope
            itemType="https://schema.org/Organization"
          >
            <span itemProp="name">
              {release?.publisher || "Unknown Publisher"}
            </span>
          </span>
        </footer>
      </Link>
    </article>
  );

  return (
    <section
      aria-labelledby="press-releases-heading"
      role="region"
      className="border border-black/10 p-3 rounded-lg"
    >
      <header className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
        <h2
          id="press-releases-heading"
          className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize"
        >
          Insider Press Release Alerts
        </h2>
        <Link
          to="/news/uranium-companies-press-release"
          className="text-green hover:text-green2 text-sm font-bold"
          aria-label="View all uranium company press releases"
        >
          view all &nbsp; &gt;
        </Link>
      </header>

      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        role="list"
        aria-label="Latest uranium company press releases"
      >
        {/* Left column */}
        <div
          className="space-y-3"
          role="list"
          aria-label="Press releases column 1"
        >
          {pressReleases.slice(0, 4).map((release, index) => (
            <PressReleaseItem
              key={release.id}
              release={release}
              index={index}
            />
          ))}
        </div>

        {/* Right column */}
        <div
          className="space-y-3"
          role="list"
          aria-label="Press releases column 2"
        >
          {pressReleases.slice(4, 8).map((release, index) => (
            <PressReleaseItem
              key={release.id}
              release={release}
              index={index + 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeLPressRelease;

// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Loader from "./Loader";
// import { PRESS_RELEASE } from "../api/uraniumAPI";

// const HomeLPressRelease = () => {
//   const [pressReleases, setPressReleases] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const formatDate = (dateString) => {
//     if (!dateString) return "Unknown Date";
//     const options = { year: "numeric", month: "short", day: "numeric" };
//     return new Date(dateString).toLocaleDateString("en-US", options);
//   };

//   useEffect(() => {
//     const fetchPressReleases = async () => {
//       try {
//         const response = await fetch(PRESS_RELEASE);
//         if (!response.ok) {
//           throw new Error("Failed to fetch press release data");
//         }
//         const data = await response.json();
//         setPressReleases(Array.isArray(data) ? data : []);
//       } catch (err) {
//         console.error("Error fetching press release data:", err);
//         setError("Unable to load press release data. Please try again later.");
//         setPressReleases([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPressReleases();
//   }, []);

//   if (loading) {
//     return <Loader />;
//   }

//   if (error) {
//     return (
//       <div className="pb-28 md:mt-5 w-full text-center text-red-500">
//         <h2 className="text-lg font-semibold">{error}</h2>
//       </div>
//     );
//   }

//   if (pressReleases.length === 0) {
//     return (
//       <div className="pb-28 md:mt-5 w-full text-center text-black1/80">
//         <h2 className="text-lg font-semibold">No Press Releases Available</h2>
//       </div>
//     );
//   }

//   const PressReleaseItem = ({ release }) => (
//     <div className="flex flex-col h-[120px] justify-between overflow-hidden group border-b border-gray-200 pb-4 last:border-b-0">
//       <Link
//         to={`/news/press-release/${release.id}`}
//         className="flex flex-col h-full"
//       >
//         <div className="mb-2">
//           <div className="flex gap-x-3">
//             {release.tickers && release.tickers.length > 0 && (
//               <span className="bg-green text-[11px] rounded-sm text-white px-2 py-1">
//                 {release.tickers[0].ticker}
//               </span>
//             )}
//           </div>
//         </div>

//         <h3 className="text-[15px] leading-tight mb-2 font-medium group-hover:underline line-clamp-2">
//           {release.title || "Press Release"}
//         </h3>
//         <div className="text-[12px] text-date space-x-2 mt-auto">
//           <span>{formatDate(release.date)}</span>
//           <span>|</span>
//           <span>{release.publisher || "Unknown Publisher"}</span>
//         </div>
//       </Link>
//     </div>
//   );

//   return (
//     <div>
//       <div className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
//         <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
//           Uranium Company Press Release
//         </h2>
//         <Link
//           to="/news/uranium-companies-press-release"
//           className="text-green hover:text-green2 text-sm font-bold frank"
//         >
//           view all &nbsp; &gt;
//         </Link>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {/* First column */}
//         <div className="space-y-4">
//           {pressReleases.slice(0, 3).map((release) => (
//             <PressReleaseItem key={release.id} release={release} />
//           ))}
//         </div>

//         {/* Second column */}
//         <div className="space-y-4">
//           {pressReleases.slice(3, 6).map((release) => (
//             <PressReleaseItem key={release.id} release={release} />
//           ))}
//         </div>

//         {/* Third column */}
//         <div className="space-y-4">
//           {pressReleases.slice(6, 9).map((release) => (
//             <PressReleaseItem key={release.id} release={release} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeLPressRelease;
