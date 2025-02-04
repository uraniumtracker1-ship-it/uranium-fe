import React from "react";
import noimg from "../assets/no-image.png";

const UrnmLibCompanyPresentations = () => {
  // PDF data array
  const pdfs = [
    {
      id: "1YAFLjdEFbNOSOsejMhWSVR_IQQY-v3GN", // Actual Google Drive file ID
      title: "Yellow Cake Investor Presentation Dec 2024",
      link: "https://drive.google.com/file/d/1YAFLjdEFbNOSOsejMhWSVR_IQQY-v3GN/view?usp=drive_link",
    },
    {
      id: "1kiI1CjCJQJoRCMnTtn3plsQcWg0R2TE9",
      title: "Western Uranium and Vanadium Corporate Presentation",
      link: "https://drive.google.com/file/d/1kiI1CjCJQJoRCMnTtn3plsQcWg0R2TE9/view?usp=drive_link",
    },
    {
      id: "19_YCqwpDaASUBm8UvcVw8OAt9d1OiZjb",
      title: "Ur Energy Corprporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/19_YCqwpDaASUBm8UvcVw8OAt9d1OiZjb/view?usp=drive_link",
    },
    {
      id: "1QHD255JFPln_CA5H8r0NgVlMW9vlWoM2",
      title: "UEC Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1QHD255JFPln_CA5H8r0NgVlMW9vlWoM2/view?usp=drive_link",
    },
    {
      id: "1i9Rp4GbBXVo568e4bveMcniMkou_4kwa",
      title: "Sprott Uranium Miners ETF Presentation Q2 2024",
      link: "https://drive.google.com/file/d/1i9Rp4GbBXVo568e4bveMcniMkou_4kwa/view?usp=drive_link",
    },
    {
      id: "1FDDIWS2F7hZkqnGp7aRufQdzEi6iYo6l",
      title: "Sprott Uranium Miners ETF Q3 2024",
      link: "https://drive.google.com/file/d/1FDDIWS2F7hZkqnGp7aRufQdzEi6iYo6l/view?usp=drive_link",
    },
    {
      id: "1edqK7Sd459b3MJuWLL-mJJvLOtvOa6KL",
      title: "Sprott Uranium Miners Etf Presentation - Sept 2024",
      link: "https://drive.google.com/file/d/1edqK7Sd459b3MJuWLL-mJJvLOtvOa6KL/view?usp=drive_link",
    },
    {
      id: "1L88cIwQeyiiUx9BwygEGUO__eMDVIYix",
      title: "Sprott Junior Unranium Miners ETF Q3 2024",
      link: "https://drive.google.com/file/d/1L88cIwQeyiiUx9BwygEGUO__eMDVIYix/view?usp=drive_link",
    },
    {
      id: "1M6RZm3tI0PLI29DZQSBiKphSgeX5IunF",
      title: "Peninsula Energy Corporate Presentation Sept 2024",
      link: "https://drive.google.com/file/d/1M6RZm3tI0PLI29DZQSBiKphSgeX5IunF/view?usp=drive_link",
    },
    {
      id: "1VJlFocr-xMFMjQjHZKRk7jdHNvRN8Ow7",
      title: "Paladin Energy Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1VJlFocr-xMFMjQjHZKRk7jdHNvRN8Ow7/view?usp=drive_link",
    },
    {
      id: "1sbNrqpD3ncMSWLa56FPorhlH4l_A_Las",
      title: "Orano 2023 annual results presentation 2023",
      link: "https://drive.google.com/file/d/1sbNrqpD3ncMSWLa56FPorhlH4l_A_Las/view?usp=drive_link",
    },
    {
      id: "1BQDQTth-KJ4t5sh3EfOwwTI4wSEJ6ZEr",
      title: "Oklo Corporate Presentation  Q3 2024",
      link: "https://drive.google.com/file/d/1BQDQTth-KJ4t5sh3EfOwwTI4wSEJ6ZEr/view?usp=drive_link",
    },
    {
      id: "1iVROlVIhUncWEx7_TyY4oW17KF6m4KbH",
      title: "NexGen Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1iVROlVIhUncWEx7_TyY4oW17KF6m4KbH/view?usp=drive_link",
    },
    {
      id: "1tnMLjsU1iaR0Zeo5EdouCs0keJ5i9e1X",
      title: "Kazatomprom Corporate Presentation November 2024",
      link: "https://drive.google.com/file/d/1tnMLjsU1iaR0Zeo5EdouCs0keJ5i9e1X/view?usp=drive_link",
    },
    {
      id: "1bIX8LZgX6CRuK41JoEXpNkc-xxs-T9pg",
      title: "Goviex Presentation Oct 2024",
      link: "https://drive.google.com/file/d/1bIX8LZgX6CRuK41JoEXpNkc-xxs-T9pg/view?usp=drive_link",
    },
    {
      id: "1t9K8gmXY9LjrG3bf5kklDoDteWTfhjYc",
      title: "Global X Uranium ETF factsheet Oct 2024",
      link: "https://drive.google.com/file/d/1t9K8gmXY9LjrG3bf5kklDoDteWTfhjYc/view?usp=drive_link",
    },
    {
      id: "1NO5X4U44sNwESyxtwToEi1Um541-LlRt",
      title: "Global Atomic Corporate Presentation November 2024",
      link: "https://drive.google.com/file/d/1NO5X4U44sNwESyxtwToEi1Um541-LlRt/view?usp=drive_link",
    },
    {
      id: "1lQIyB4m155riEogI7aXlxXw0tbkDyCTM",
      title: "Fission Uranium Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1lQIyB4m155riEogI7aXlxXw0tbkDyCTM/view?usp=drive_link",
    },
    {
      id: "1hOiBSRfhzBY-VMqOnOVhiUPRJ2h4Ae-h",
      title: "F3 Uranium Corporate Presentation Dec 2024",
      link: "https://drive.google.com/file/d/1hOiBSRfhzBY-VMqOnOVhiUPRJ2h4Ae-h/view?usp=drive_link",
    },
    {
      id: "1NkC93B-t71UEUP3YptPl14QIqYpg24T4",
      title: "Energy Fuels Corporate Presentation Dec 2024",
      link: "https://drive.google.com/file/d/1NkC93B-t71UEUP3YptPl14QIqYpg24T4/view?usp=drive_link",
    },
    {
      id: "1-Q7qV2e0kHGoeakQXjWuHYLr-SPZZBi5",
      title: "Denison Mines Investor Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1-Q7qV2e0kHGoeakQXjWuHYLr-SPZZBi5/view?usp=drive_link",
    },
    {
      id: "1EuhwVNXkXQ7HMJ8bN0-r_yJuJJfZVTh4",
      title: "Deep Yellow Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1EuhwVNXkXQ7HMJ8bN0-r_yJuJJfZVTh4/view?usp=drive_link",
    },
    {
      id: "1cxptupjoxWGtyVM-_ljvxHPQFht1oPgB",
      title: "Cosa Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1cxptupjoxWGtyVM-_ljvxHPQFht1oPgB/view?usp=drive_link",
    },
    {
      id: "1FKJqc2bJyA33YZI1pGHqUW60wNNHJpsO",
      title: "Commodities Tracker Chart September 2024 - Global X Oct 2024",
      link: "https://drive.google.com/file/d/1FKJqc2bJyA33YZI1pGHqUW60wNNHJpsO/view?usp=drive_link",
    },
    {
      id: "12juv-OttYofJkhpFc8xulZN9aQCRciwe",
      title: "Centrus Energy Corporate Presentation August 2024",
      link: "https://drive.google.com/file/d/12juv-OttYofJkhpFc8xulZN9aQCRciwe/view?usp=drive_link",
    },
    {
      id: "1A1Dmj4smkCQ8w9k4R1k0Ff0plQzkRGMy",
      title: "CanAlaska Uranium Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1A1Dmj4smkCQ8w9k4R1k0Ff0plQzkRGMy/view?usp=drive_link",
    },
    {
      id: "13FezUbE5fu4ATeJyJjgqiqpP5DuNEu7L",
      title: "Cameco Investor Presentation - Cameco Q2 2024",
      link: "https://drive.google.com/file/d/13FezUbE5fu4ATeJyJjgqiqpP5DuNEu7L/view?usp=drive_link",
    },
    {
      id: "10_QFvE9Tpmudhpinue6y82sKLVbuhSPP",
      title: "Boss Energy Corporate Presentation Aug 2024",
      link: "https://drive.google.com/file/d/10_QFvE9Tpmudhpinue6y82sKLVbuhSPP/view?usp=drive_link",
    },
    {
      id: "1OVTLh2fPZGFGNeaSk0ot0kEXmXu6DdTH",
      title: "Baselode Energy Corporate Presentation Oct 2024",
      link: "https://drive.google.com/file/d/1OVTLh2fPZGFGNeaSk0ot0kEXmXu6DdTH/view?usp=drive_link",
    },
    {
      id: "193Xj5OlbZBzWziVbaCZ1cr7iK0BAf3jN",
      title: "Bannerman Energy Corporate Presentation August 2024",
      link: "https://drive.google.com/file/d/193Xj5OlbZBzWziVbaCZ1cr7iK0BAf3jN/view?usp=drive_link",
    },
    {
      id: "1zUzx0nfPxznXKArELeliE4YSzfbAPanU",
      title: "Aura Energy Corporate Presentation Sept 2024",
      link: "https://drive.google.com/file/d/1zUzx0nfPxznXKArELeliE4YSzfbAPanU/view?usp=drive_link",
    },
    {
      id: "14P4-EDRkrK2QsnYdOZ9yENrIuOVoU9tz",
      title: "Atomic Minerals Corporate Presentation Oct 2024",
      link: "https://drive.google.com/file/d/14P4-EDRkrK2QsnYdOZ9yENrIuOVoU9tz/view?usp=drive_link",
    },
    {
      id: "1e2NXPN6F8tloRTP-PlQUKlZ5yWXEDUXO",
      title: "ATHA Energy Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1e2NXPN6F8tloRTP-PlQUKlZ5yWXEDUXO/view?usp=drive_link",
    },
    {
      id: "1hvP1CLnPQB7c77tKHIUg9vlGF15af4F4",
      title: "Alligator Energy Corporate Presentation Nov 2024",
      link: "https://drive.google.com/file/d/1hvP1CLnPQB7c77tKHIUg9vlGF15af4F4/view?usp=drive_link",
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Company Presentations
      </h2>

      {/* <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {pdfs.map((pdf) => (
          <div key={pdf.id} className="rounded-sm bg-green/0 p-">
           
            <img
              src={`https://drive.google.com/thumbnail?id=${pdf.id}`}
              alt={pdf.title}
              className="w-full h-56 object-cover rounded border"
              onError={(e) => {
                console.error("Thumbnail failed to load for:", pdf.id); // Debugging
                e.target.onerror = null; // Prevent infinite loop
                e.target.src =
                  "https://png.pngtree.com/png-vector/20190820/ourmid/pngtree-no-image-vector-illustration-isolated-png-image_1694547.jpg";
              }}
            />
        
            <h3 className="text-lg text-center text-black1/90 font-medium mt-2">
              {pdf.title}
            </h3>
         
            <a
              href={pdf.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green2/90 text-[13px] text-center hover:underline mt-2 block"
            >
              Open PDF &rarr;
            </a>
          </div>
        ))}
      </div> */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-1 gap-x-8">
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

export default UrnmLibCompanyPresentations;
