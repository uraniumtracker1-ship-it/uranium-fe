import React from "react";

const Data2ODFAiNewsitem = ({ data }) => {
  return (
    <div className="mt-5 rounded-lg sm:ml-7">
      {/* News cards */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
        {data.newsItems.map((item, index) => (
          <div key={index} className="bg-zinc-800/20 shadow-lg rounded-lg p-4">
            <h3 className="font-semibold text-white/90 text-[18px] ">
              {item.headline}
            </h3>
            {item.subheadline && (
              <p className="text-white/40 mt-3">{item.subheadline}</p>
            )}
            <p className="text-white/20 text-sm mt-3">
              <span>{item.date ? item.date : "N/A"}</span> |{" "}
              <span>{item.source}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Data2ODFAiNewsitem;
