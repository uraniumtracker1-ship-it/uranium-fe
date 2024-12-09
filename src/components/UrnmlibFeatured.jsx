// import React from "react";
// import p1 from "../../public/featured_pdfs/Analysis of Uranium Supply to 2050 - IAEA (featured).pdf";
// import p2 from "../../public/featured_pdfs/Nuclear Power Reactors in the World - IAEA.pdf";
// import p3 from "../../public/featured_pdfs/The Case for Nuclear as a sustainable investment - The Center for ESG.pdf";
// import p4 from "../../public/featured_pdfs/Uranium Miners and the Global Clean Energy Transition Whitepaper - Sprott.pdf";
// import i1 from "../../public/featured_pdfs/i1.png";
// import i2 from "../../public/featured_pdfs/i2.png";
// import i3 from "../../public/featured_pdfs/i3.png";
// import i4 from "../../public/featured_pdfs/i4.png";

// const UrnmlibFeatured = () => {
//   const pdfs = [
//     {
//       id: p1, // Actual Google Drive file ID
//       title: "Analysis of Uranium Supply to 2050 - IAEA",
//       link: p1,
//       img: i1,
//     },
//     {
//       id: p2,
//       title: "Nuclear Power Reactors in the World - IAEA",
//       link: p2,
//       img: i2,
//     },
//     {
//       id: p3,
//       title:
//         "The Case for Nuclear as a sustainable investment - The Center for ESG",
//       link: p3,
//       img: i3,
//     },
//     {
//       id: p4,
//       title:
//         "Uranium Miners and the Global Clean Energy Transition Whitepaper - Sprott",
//       link: p4,
//       img: i4,
//     },
//   ];

//   return (
//     <div>
//       <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
//         Featured
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
//         {pdfs.map((pdf) => (
//           <div key={pdf.id} className="rounded-sm bg-green/0 p-">
//             {/* PDF Thumbnail */}
//             <img
//               src={pdf.img}
//               alt={pdf.title}
//               className="w-full h-48 object-bottom object-cover rounded border"
//               onError={(e) => {
//                 console.error("Thumbnail failed to load for:", pdf.id); // Debugging
//                 e.target.onerror = null; // Prevent infinite loop
//                 e.target.src =
//                   "https://png.pngtree.com/png-vector/20190820/ourmid/pngtree-no-image-vector-illustration-isolated-png-image_1694547.jpg";
//               }}
//             />
//             {/* PDF Title */}
//             <h3 className="text-lg text-black1/90 font-medium mt-2">
//               {pdf.title}
//             </h3>
//             {/* Open PDF Button */}
//             <a
//               href={pdf.link}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-green2/90 text-[13px] hover:underline mt-2 block"
//             >
//               View PDF &rarr;
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default UrnmlibFeatured;

import React from "react";
import p1 from "../../public/featured_pdfs/Analysis of Uranium Supply to 2050 - IAEA (featured).pdf";
import p2 from "../../public/featured_pdfs/Nuclear Power Reactors in the World - IAEA.pdf";
import p3 from "../../public/featured_pdfs/The Case for Nuclear as a sustainable investment - The Center for ESG.pdf";
import p4 from "../../public/featured_pdfs/Uranium Miners and the Global Clean Energy Transition Whitepaper - Sprott.pdf";
import i1 from "../../public/featured_pdfs/i1.png";
import i2 from "../../public/featured_pdfs/i2.png";
import i3 from "../../public/featured_pdfs/i3.png";
import i4 from "../../public/featured_pdfs/i4.png";

const UrnmlibFeatured = () => {
  const pdfs = [
    {
      id: p1,
      title: "Analysis of Uranium Supply to 2050 - IAEA",
      link: p1,
      img: i1,
    },
    {
      id: p2,
      title: "Nuclear Power Reactors in the World - IAEA",
      link: p2,
      img: i2,
    },
    {
      id: p3,
      title:
        "The Case for Nuclear as a sustainable investment - The Center for ESG",
      link: p3,
      img: i3,
    },
    {
      id: p4,
      title:
        "Uranium Miners and the Global Clean Energy Transition Whitepaper - Sprott",
      link: p4,
      img: i4,
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Featured
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 ">
        {pdfs.map((pdf) => (
          <div
            key={pdf.id}
            className="rounded-sm bg-green/0 p-0 cursor-pointer hover:underline"
            onClick={() => window.open(pdf.link, "_blank")}
          >
            {/* PDF Thumbnail */}
            <img
              src={pdf.img}
              alt={pdf.title}
              className="w-full h-48 object-bottom object-cover rounded border"
              onError={(e) => {
                console.error("Thumbnail failed to load for:", pdf.id);
                e.target.onerror = null;
                e.target.src =
                  "https://png.pngtree.com/png-vector/20190820/ourmid/pngtree-no-image-vector-illustration-isolated-png-image_1694547.jpg";
              }}
            />
            {/* PDF Title */}
            <h3 className="text-base text-black1/90 font-medium mt-2 ">
              {pdf.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UrnmlibFeatured;
