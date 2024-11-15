import React from "react";

const Data2ODFAiNewsitem = ({ data }) => {
  return (
    <div className="mt-5 rounded-lg sm:ml-7">
      {/* News cards */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
        {data.newsItems.map((item, index) => (
          <div key={index} className="bg-white border border-date/10 rounded-lg p-4">
            <h3 className="font-semibold text-lightgray text-[18px] ">
              {item.headline}
            </h3>
            {item.subheadline && (
              <p className="text-lightgray mt-3">{item.subheadline}</p>
            )}
            <p className="text-date text-sm mt-3">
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
