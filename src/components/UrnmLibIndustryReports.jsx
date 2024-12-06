import React from "react";

const UrnmLibIndustryReports = () => {
  const pdfs = [
    {
      id: "1z7_3oqVEYp3BnoWlShWjpauLgF1TbAx6", 
      title: "Yellow Cake Investor Presentation",
      link: "https://drive.google.com/file/d/1z7_3oqVEYp3BnoWlShWjpauLgF1TbAx6/view?usp=drive_link",
    },
    {
      id: "1kiI1CjCJQJoRCMnTtn3plsQcWg0R2TE9",
      title: "Western Uranium & Vanadium Corporate Presentation",
      link: "https://drive.google.com/file/d/1kiI1CjCJQJoRCMnTtn3plsQcWg0R2TE9/",
    },
    {
      id: "19_YCqwpDaASUBm8UvcVw8OAt9d1OiZjb",
      title: "Ur-Energy Corprporate Presentation",
      link: "https://drive.google.com/file/d/19_YCqwpDaASUBm8UvcVw8OAt9d1OiZjb/",
    },
    {
      id: "1QHD255JFPln_CA5H8r0NgVlMW9vlWoM2",
      title: "UEC-Corporate-Presentation",
      link: "https://drive.google.com/file/d/1QHD255JFPln_CA5H8r0NgVlMW9vlWoM2/",
    },
    {
      id: "1i9Rp4GbBXVo568e4bveMcniMkou_4kwa",
      title: "Sprott-Uranium-Miners ETF Presentation Q2",
      link: "https://drive.google.com/file/d/1i9Rp4GbBXVo568e4bveMcniMkou_4kwa/",
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Industry Reports
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-x-9">
        {pdfs.map((pdf) => (
          <div
            key={pdf.id}
            className="bg-green/0 border-b border-date/15 py-2 pb-4 rounded-sm"
          >
            <h1 className="text-lg text-black1/90 font-medium"> {pdf.title}</h1>
            <a
              href={pdf.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green2/90 w-fit text-[13px] hover:underline mt-1 block"
            >
              Open PDF &rarr;
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UrnmLibIndustryReports;
