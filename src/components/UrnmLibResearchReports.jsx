import React from "react";

const UrnmLibResearchReports = () => {
  const pdfs = [
    {
      id: "1Ug63wyDkFGxFZq33XZZlkKHTbnNnaSm",
      title: "Uranium Market Outlook - March 2023 Jefferies",
      link: "https://drive.google.com/file/d/1Ug63wyDkFGxFZq33XZZlkKHTbnNnaSm-/view?usp=drive_link",
    },
    {
      id: "1NpntrdGdkB_jKihJTYEC_MTmUtvKK6Mf",
      title: "Uranium Macro Update November 2024 - Cantor Fitzgerald",
      link: "https://drive.google.com/file/d/1NpntrdGdkB_jKihJTYEC_MTmUtvKK6Mf/view?usp=drive_link",
    },
    {
      id: "1n34ADoOvNY1LCewmpX9FLXAsjn0YHZMZ",
      title: "Uranium Macro Update August 2024 - Cantor Fitzgerald",
      link: "https://drive.google.com/file/d/1n34ADoOvNY1LCewmpX9FLXAsjn0YHZMZ/view?usp=drive_link",
    },
    {
      id: "1cSVbxKZ46W6izGmpA9VIWg3rZ93yIHhJ",
      title: "RBC Uranium report  Nov 2024 - RBC",
      link: "https://drive.google.com/file/d/1cSVbxKZ46W6izGmpA9VIWg3rZ93yIHhJ/view?usp=drive_link",
    },
    {
      id: "11KXHMk2pVQ3-M3JjP7DmvEEJsDcThVhs",
      title: "NexGen Research Report - RBC",
      link: "https://drive.google.com/file/d/11KXHMk2pVQ3-M3JjP7DmvEEJsDcThVhs/view?usp=drive_link",
    },
    {
      id: "1kR3SF8XKjmZEWgB-wBTdDbWoTtiRqqL6",
      title: "Fission Uranium Resarch Report Jan 2024 - Cantor Fitzgerald",
      link: "https://drive.google.com/file/d/1kR3SF8XKjmZEWgB-wBTdDbWoTtiRqqL6/view?usp=drive_link",
    },
    {
      id: "15sI6sOQ3xUeb5w3eR3ZW2DV9uthnaJyP",
      title: "Fission Uranium Aug 2024- Haywood Securities",
      link: "https://drive.google.com/file/d/15sI6sOQ3xUeb5w3eR3ZW2DV9uthnaJyP/view?usp=drive_link",
    },
    {
      id: "1tvbjP0i3dxaR7lHcsV4AVJyubKZErbgM",
      title: "Denison Mines Research Report Nov 2024 - Cantor Fitzgerald",
      link: "https://drive.google.com/file/d/1tvbjP0i3dxaR7lHcsV4AVJyubKZErbgM/view?usp=drive_link",
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Research Reports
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

export default UrnmLibResearchReports;
