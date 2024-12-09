import React from "react";

const UrnmLibInfographics = () => {
  const pdfs = [
    {
      id: "1WuEr4dsKrwsN7j-HNhSDLs4DXs-LzJ6k",
      title: "What are Microreactors infographics - US Department of Energy",
      link: "https://drive.google.com/file/d/1WuEr4dsKrwsN7j-HNhSDLs4DXs-LzJ6k/view?usp=drive_link",
    },
    {
      id: "1bkn1uBQ1tyeZi3WZ5nYC8lb28k1iDHfr",
      title: "The Flexibility of Nuclear Infographic - US Department of Energy",
      link: "https://drive.google.com/file/d/1bkn1uBQ1tyeZi3WZ5nYC8lb28k1iDHfr/view?usp=drive_link",
    },
    {
      id: "19N--tYNKT75r9TROLsaPY190M-3BE-qK",
      title:
        "High Assey Low Enriched Uranium Infographics - US Department of Energy",
      link: "https://drive.google.com/file/d/19N--tYNKT75r9TROLsaPY190M-3BE-qK/view?usp=drive_link",
    },
    {
      id: "1IOclOP41nPQtCY04RPgSP7DIKkFvZL9N",
      title:
        "5 Fast Fascts on Spent Nuclear Fuel Infographics - US Department of Energy",
      link: "https://drive.google.com/file/d/1IOclOP41nPQtCY04RPgSP7DIKkFvZL9N/view?usp=drive_link",
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Infographics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-1 gap-x-9">
        {pdfs.map((pdf) => (
          <div
            key={pdf.id}
            className="bg-green/0  py-2 pb-4 rounded-sm cursor-pointer hover:underline"
            onClick={() => window.open(pdf.link, "_blank")}
          >
            <h1 className="text-base text-black1/90 font-medium">
              {" "}
              {pdf.title}
            </h1>
            {/* <a
              href={pdf.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green2/90 w-fit text-[13px] hover:underline mt-1 block"
            >
              Open PDF &rarr;
            </a> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UrnmLibInfographics;
