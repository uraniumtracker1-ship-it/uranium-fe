import React from "react";

const UrnmLibIndustryReports = () => {
  const pdfs = [
    {
      id: "1LuQ1ZD9YounabSSFieps1pYmxGBRknJ9",
      title: "2023 Uranium Marketing Annual Report - US Energy Information",
      link: "https://drive.google.com/file/d/1LuQ1ZD9YounabSSFieps1pYmxGBRknJ9/view?usp=sharing",
    },
    {
      id: "1G_JSE3FC7lK0e0U9flFFLWuXFMRNxA_q",
      title: "Analysis of Uranium Supply to 2050 - IAEA (featured)",
      link: "https://drive.google.com/file/d/1G_JSE3FC7lK0e0U9flFFLWuXFMRNxA_q/view?usp=sharing",
    },
    {
      id: "1KR9MBnbApnUsChGj51ZY-aaMZuvBg66n",
      title: "Assessment of Defence in Depth for Nuclear Power Plants - IAEA",
      link: "https://drive.google.com/file/d/1KR9MBnbApnUsChGj51ZY-aaMZuvBg66n/view?usp=sharing",
    },
    {
      id: "1dHvkjYYZz0wRWPGGSXZbyd29z_7wa6yg",
      title:
        "Deploying a World-Renowned Advanced Nuclear Industry in Texas - Texas Nuclear Working Group",
      link: "https://drive.google.com/file/d/1dHvkjYYZz0wRWPGGSXZbyd29z_7wa6yg/view?usp=sharing",
    },
    {
      id: "1S6WLmI09honSX7tHzCiG-1hk1tU8CZlK",
      title: "Developments in Russian Enriched Uranium Trade - Rusi.org",
      link: "https://drive.google.com/file/d/1S6WLmI09honSX7tHzCiG-1hk1tU8CZlK/view?usp=sharing",
    },
    {
      id: "1UNKEIpUdz8P0XMj8wwEntPdniMv6vime",
      title:
        "Domestic Uranium Production Report Q2 2024 - US Energy Information",
      link: "https://drive.google.com/file/d/1UNKEIpUdz8P0XMj8wwEntPdniMv6vime/view?usp=sharing",
    },
    {
      id: "1D4xP6BG68NKnYtWuIj7OqzmCmoBjiVIO",
      title:
        "Federal Register Report on the Effect of Imports of Uranium on National Security - US Gov",
      link: "https://drive.google.com/file/d/1D4xP6BG68NKnYtWuIj7OqzmCmoBjiVIO/view?usp=sharing",
    },
    {
      id: "1sm33lFsZjeXEGfEo4tiAyraG7FV3MR1p",
      title: "Global Inventories of Secondary Uranium Supplies - IAEA",
      link: "https://drive.google.com/file/d/1sm33lFsZjeXEGfEo4tiAyraG7FV3MR1p/view?usp=sharing",
    },
    {
      id: "10h1RfHhxaDrl0VgURPOPnYfhoQMEQ8kO",
      title: "Identification and Categorization at Nuclear Facilities - IAEA",
      link: "https://drive.google.com/file/d/10h1RfHhxaDrl0VgURPOPnYfhoQMEQ8kO/view?usp=sharing",
    },
    {
      id: "1NvJnY44DvZAAGtrZCcZoKsXY8DN2MYLe",
      title:
        "Independent Spectator Uranium Report- May 2024 - Independent Speculator",
      link: "https://drive.google.com/file/d/1NvJnY44DvZAAGtrZCcZoKsXY8DN2MYLe/view?usp=sharing",
    },
    {
      id: "1L8xRd-q3dSovIgtjQoMwX_vcRkO0WwE3",
      title: "Nuclear Power Reactors in the World - IAEA",
      link: "https://drive.google.com/file/d/1L8xRd-q3dSovIgtjQoMwX_vcRkO0WwE3/view?usp=sharing",
    },
    {
      id: "1FJ8bWOjy6PwN3fcYObizo3ljpFyU7LvY",
      title: "Radiation Protection Aspects for Nuclear Power Plants - IAEA",
      link: "https://drive.google.com/file/d/1FJ8bWOjy6PwN3fcYObizo3ljpFyU7LvY/view?usp=sharing",
    },
    {
      id: "1o4s36u7yS-swQDcjmzLLwo5myM2E-O5X",
      title:
        "The Case for Nuclear as a sustainable investment - The Center for ESG",
      link: "https://drive.google.com/file/d/1o4s36u7yS-swQDcjmzLLwo5myM2E-O5X/view?usp=sharing",
    },
    {
      id: "17OnTGwt6fbG_58DsEIs2qA_E4B-fvtAX",
      title:
        "The Supply of Enriched Uranium March 2024 - EnerData Intelligence",
      link: "https://drive.google.com/file/d/17OnTGwt6fbG_58DsEIs2qA_E4B-fvtAX/view?usp=sharing",
    },
    {
      id: "1ulVfR05Ghl1bD10cN_wdNEW45a4PHerB",
      title: "Uranium 2022 - IAEA and NEA",
      link: "https://drive.google.com/file/d/1ulVfR05Ghl1bD10cN_wdNEW45a4PHerB/view?usp=sharing",
    },
    {
      id: "1t1zzoto67iy_OhBUrdUHgPWpKDHoJMEK",
      title: "Uranium Exploration Planning, Management and Practice - IAEA",
      link: "https://drive.google.com/file/d/1t1zzoto67iy_OhBUrdUHgPWpKDHoJMEK/view?usp=sharing",
    },
    {
      id: "1Z5xq_qsgsD5MeZA3u98DfZJEQFdbR9rh",
      title:
        "Uranium Miners and the Global Clean Energy Transition Whitepaper - Sprott",
      link: "https://drive.google.com/file/d/1Z5xq_qsgsD5MeZA3u98DfZJEQFdbR9rh/view?usp=sharing",
    },
    {
      id: "1Cene1_D9-AMoMxVwdTsdXT6NXFjmF-Vb",
      title: "Uranium Mining in Virginia - National Academy of Sciences",
      link: "https://drive.google.com/file/d/1Cene1_D9-AMoMxVwdTsdXT6NXFjmF-Vb/view?usp=sharing",
    },
    {
      id: "1HND4scVsbxVPoyet2wnvT4-DvEmFjmcs",
      title: "US Nuclear Energy Deployment Framework Nov 2024 - US Gov",
      link: "https://drive.google.com/file/d/1HND4scVsbxVPoyet2wnvT4-DvEmFjmcs/view?usp=sharing",
    },
    {
      id: "14C5GE3TepiS-Ub1yg1B2Chg01WzRr0Lj",
      title: "World Distrubution of Uranium Deposits - IAEA",
      link: "https://drive.google.com/file/d/14C5GE3TepiS-Ub1yg1B2Chg01WzRr0Lj/view?usp=sharing",
    },
    {
      id: "1kwLWMvjBbw6Vi1JyMYO1325uS58A6KCZ",
      title: "World Energy Outlook 2023 - International Energy Agency",
      link: "https://drive.google.com/file/d/1kwLWMvjBbw6Vi1JyMYO1325uS58A6KCZ/view?usp=sharing",
    },
    {
      id: "19lCsogGHOjAt0qDPo_U7n0-Wjo0e_ZfF",
      title:
        "World Nuclear Performance Report 2024 - World Nuclear Association",
      link: "https://drive.google.com/file/d/19lCsogGHOjAt0qDPo_U7n0-Wjo0e_ZfF/view?usp=sharing",
    },
    {
      id: "1f3m1nFB6WRLR0Un0FXRRHKr2_Dn9Sjmm",
      title: "Equity Research Quick Take",
      link: "https://drive.google.com/file/d/1f3m1nFB6WRLR0Un0FXRRHKr2_Dn9Sjmm/view?usp=sharing",
    },
    {
      id: "1KqLe9G0ayH1etoJQ9QPMdA6dVS-UjtiR",
      title:
        "Copper and Uranium - The Coming Divergence Dec 2024 - Goehring & Rozencwajg",
      link: "https://drive.google.com/file/d/1KqLe9G0ayH1etoJQ9QPMdA6dVS-UjtiR/view?usp=sharing",
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Industry Reports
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

export default UrnmLibIndustryReports;
