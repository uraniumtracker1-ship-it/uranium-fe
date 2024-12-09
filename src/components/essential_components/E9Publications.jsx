import React from "react";

const E9Publications = () => {
  const books = [
    {
      title: "A Short History of Nuclear Regulation, 1946–2024",
      link: "https://www.nrc.gov/docs/ML2421/ML24211A051.pdf",
      author: "Walker and Wellock",
      description:
        "This publication provides a concise history of nuclear regulation in the United States from 1946 to 2024, offering insights into the key developments, policies, and challenges that have shaped the field.",
    },
    {
      title:
        "Advanced Non-Light-Water Reactors Materials and Operational Experience",
      link: "https://www.nrc.gov/docs/ML1835/ML18353B121.pdf",
      author: "NUMARK Associates, et al",
      description:
        "This report reviews domestic and international operating experience for advanced non-light-water reactors, focusing on materials and component integrity in sodium-cooled fast reactors (SFRs) and high-temperature gas-cooled reactors (HTGRs).",
    },
    {
      title: "Atoms for Peace and War Rree",
      link: "https://www.energy.gov/sites/default/files/2013/08/f2/HewlettandHollAtomsforPeaceandWarComplete.pdf",
      author: "Hewlett and Holl",
      description:
        "This publication offers an in-depth exploration of the history of the nuclear enterprise in the United States, providing valuable insights into its development and legacy.",
    },
    {
      title: "Can Nuclear Power Go Local?",
      link: "https://issues.org/nuclear-power-local-democratic-progressive-lovering-hobbs-baker/",
      author: "Jessica Lovering, Suzanne Hobbs Baker",
      description:
        "This article examines the historical association of nuclear power with centralized, hierarchical structures and advocates for a transformation towards more democratic, community-focused approaches to align with progressive values and effectively address climate change.",
    },
    {
      title:
        "Carbon Neutrality in the UNECE Region - Technology Interplay under the Carbon Neutrality Concept",
      link: "https://unece.org/sustainable-energy/publications/carbon-neutrality-unece-region-technology-interplay-under-carbon",
      author: "UNECE",
      description:
        "This publication emphasizes the urgent need for governments, the private sector, and regulators to implement bold actions, establish supportive regulatory frameworks, and integrate innovative energy technologies to achieve a low-carbon economy while addressing climate targets and ensuring global sustainability.",
    },
    {
      title: "Control of nuclear reactors and power plants",
      link: "https://catalog.hathitrust.org/Record/001619690",
      author: "M. A. Schultz",
      description:
        "This textbook focuses on the principles and methods for controlling nuclear reactors and power plants, providing essential knowledge on reactor dynamics, control systems, and operational strategies for safe and efficient energy production.",
    },
    {
      title: "Introduction to nuclear reactor theory",
      link: "https://babel.hathitrust.org/cgi/pt?id=coo.31924004142463&view=1up&seq=6",
      author: "Lamarsh",
      description:
        "This textbook provides a comprehensive introduction to nuclear reactor theory, covering the fundamental principles of reactor physics, neutron behavior, and the mathematical methods used in reactor analysis and design.",
    },
    {
      title: "NRC Regulatory History of Non-Light Water Reactors (1950-2019)",
      link: "https://www.nrc.gov/docs/ML1928/ML19282B504.pdf",
      author: "Pranab Samanta, David Diamond, and William Horak",
      description:
        "This report describes the U.S. Nuclear Regulatory Commission’s (NRC’s) history with the licensing of non-light water reactors (non-LWRs). The focus is on regulatory policy and licensing issues that have arisen in the past so that NRC staff will be in a better position to deal with these matters in the future (2019-06-10)",
    },
    {
      title: "Nuclear Physics and Reactor Theory",
      link: "https://www.standards.doe.gov/standards-documents/1000/1019-bhdbk-1993-v1/@@images/file",
      author: "DOE Fundamentals",
      description:
        "This publication offers a detailed overview of nuclear physics and reactor theory, explaining the fundamental principles of nuclear reactions, reactor operations, and the scientific concepts essential for understanding nuclear energy systems.",
    },
    {
      title: "Nuclear power engineering",
      link: "https://babel.hathitrust.org/cgi/pt?id=mdp.39015000471022&seq=9",
      author: "El-Wakil, M. M.",
      description:
        "This textbook provides a foundational understanding of nuclear power engineering, covering the principles, design, and operation of nuclear reactors, as well as their applications and role in energy production.",
    },
    {
      title: "Nuclear Reactor Analysis",
      link: "https://deepblue.lib.umich.edu/handle/2027.42/89079",
      author: "Duderstadt & Hamilton",
      description:
        "This textbook provides an in-depth exploration of nuclear reactor analysis, focusing on the principles of reactor physics, neutron transport, and the mathematical techniques essential for reactor design and operation.",
    },
    {
      title: "Nuclear Reactor Theory",
      link: "https://www.osti.gov/biblio/4074688",
      author: "Bell and Glasstone",
      description:
        "This textbook aims to explain the key physical concepts and mathematical methods for predicting neutron behavior in nuclear reactors, prioritizing practical understanding and avoiding unnecessary mathematical complexity.",
    },
    {
      title: "Plentiful Energy: The Story of the Integral Fast Reactor",
      link: "https://www.thesciencecouncil.com/pdfs/PlentifulEnergy.pdf",
      author: "Charles Till and Yoon Chang",
      description:
        "This book recounts the development of the Integral Fast Reactor, highlighting its innovative design, potential for sustainable energy production, and role in addressing nuclear waste and energy challenges.",
    },
    {
      title: "Principles Of Nuclear Chemistry",
      link: "https://archive.org/details/in.ernet.dli.2015.288445/page/n3/mode/2up",
      author: " Williams Russell R.",
      description:
        "This textbook explores the fundamental principles of nuclear chemistry, including the behavior of radioactive materials, nuclear reactions, and their applications in energy production, medicine, and industry.",
    },
    {
      title: "Principles of nuclear reactor engineering",
      link: "https://babel.hathitrust.org/cgi/pt?id=mdp.39015078695106",
      author: "Glasstone",
      description:
        "This textbook covers the fundamental principles of nuclear reactor engineering, including reactor design, operation, and the scientific and technical concepts underlying nuclear energy systems.",
    },
    {
      title: "Reactor Noise: An AEC Monograph",
      link: "https://babel.hathitrust.org/cgi/pt?id=uc1.b4118397&view=1up&seq=7",
      author: "Joseph A. Thie",
      description:
        "This book delves into the study of reactor noise, exploring the fluctuations in nuclear reactor systems, their underlying physical principles, and their applications in diagnostics and reactor monitoring.",
    },
    {
      title: "Technology Brief Nuclear Power",
      link: "https://unece.org/sites/default/files/2021-08/Nuclear%20brief_EN.pdf",
      author: "UNECE",
      description:
        "This UNECE technology brief highlights nuclear power's role as a low-carbon energy source essential for achieving carbon neutrality, discusses advancements like small modular reactors, and emphasizes the need for supportive policies and financing to integrate nuclear energy into sustainable energy systems",
    },
    {
      title: "Why Nuclear Power Must Be Part of the Energy Solution",
      link: "https://e360.yale.edu/features/why-nuclear-power-must-be-part-of-the-energy-solution-environmentalists-climate",
      author: "Richard Rhodes",
      description:
        "This article argues that nuclear power is essential for addressing climate change, highlighting its low-carbon benefits and urging environmentalists to reconsider their opposition to its use.",
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Publications and Textbooks
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-2 ">
        {books.map((book) => (
          <div
            key={book.id}
            className="rounded-sm bg-green/0 pb-5 border-b  cursor-pointer hover:underline"
            onClick={() => window.open(book.link, "_blank")}
          >
            {/* book Title */}
            <h3 className="text-[19px] text-black1/90 font-medium mt-2 ">
              {book.title}
            </h3>
            <p className="text-date text-xs">{book.author}</p>
            <p className="text-lightgray font-light text-[16px] mt-2">
              {book.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default E9Publications;
