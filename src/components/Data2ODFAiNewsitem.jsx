import React from "react";

const Data2ODFAiNewsitem = ({ data }) => {
  return (
    <div className="mt-5 rounded-lg">
      {/* News cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {data.newsItems.map((item, index) => (
          <div key={index} className="border-[1px] border-white/10 rounded-lg p-4">
            <h3 className="font-semibold text-white/90 text-[16px] frank">{item.headline}</h3>
            {item.subheadline && (
              <p className="text-white/30 mt-1">{item.subheadline}</p>
            )}
            <p className="text-white/20 text-sm mt-2">
              <span>{item.date ? item.date : "N/A"}</span> | <span>{item.source}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Data2ODFAiNewsitem;
