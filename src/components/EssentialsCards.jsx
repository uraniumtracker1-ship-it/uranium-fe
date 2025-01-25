import { useEffect, useState } from "react";
import { gsap } from "gsap";
import e1 from "../assets/e1.jpg";
import e2 from "../assets/e2.jpg";
import e8 from "../assets/e8.jpg";
import e9 from "../assets/e9.jpg";

const cardData = [
  {
    href: "/essentials/e1",
    image: e1,
    title: "What is Uranium?",
    description:
      "Uranium is a naturally occurring element with the symbol U and atomic number 92...",
  },
  {
    href: "/essentials/e2",
    image: e2,
    title: "Natural Occurence of Uranium",
    description:
      "Uranium is a naturally occurring element found throughout the Earth's crust, though it is not evenly distributed...",
  },
  {
    href: "/essentials/e3",
    image:
      "https://g.foolcdn.com/editorial/images/459568/ranger-uranium-mine-in-australia.jpg",
    title: "Global Distribution of uranium Resources",
    description:
      "The global distribution of Uranium resources is highly uneven, with significant ...",
  },
  {
    href: "/essentials/e4",
    image: "https://www.ausimm.com/globalassets/bulletin/plummer-figure4.png",
    title: "Where can uranium be found?",
    description:
      "Uranium is widely distributed in the Earth's crust, and its geological occurrence can be...",
  },
  {
    href: "/essentials/e5",
    image:
      "https://ahf.nuclearmuseum.org/wp-content/uploads/2018/07/Shinkolobwe_mine.jpg",
    title: "The history of uranium",
    description:
      "Uranium's journey from a little-known element to a central player in nuclear science and global...",
  },
  {
    href: "/essentials/e6",
    image:
      "https://cardinalnews.org/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-21-at-3.16.03-PM.jpeg",
    title: "Environmental impact of uranium",
    description:
      "Uranium is a naturally occurring element with the symbol U and atomic number 92. It is a dense...",
  },
  {
    href: "/essentials/e7",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/48/Uranium_Processing_Facility_001.jpg",
    title: "Uranium Processing",
    description:
      "Uranium processing is the critical step that transforms raw uranium ore into a refined form...",
  },
  {
    href: "/essentials/e8",
    image: e8,
    title: "Uranium Glossary",
    description:
      "This glossary provides clear definitions of important terms in nuclear science and technology...",
  },
  {
    href: "/essentials/e9",
    image: e9,
    title: "Reading List",
    description:
      "Explore an extensive collection of books, textbooks, and publications dedicated to uranium...",
  },
];

const EssentialsCards = () => {
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 768); // Adjust screen size breakpoint if needed
    };

    handleResize(); // Check screen size on initial load
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    gsap.from(".card", {
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 1,
      ease: "power2.out",
    });
  }, []);

  const truncateText = (text, length) =>
    text.length > length ? `${text.slice(0, length)}...` : text;

  return (
    <div className="px-2 pb-20 mt-16 lg:mt-16 lg:w-[90%] mx-auto w-[90%] lg:px-[1rem]">
      <div className="mt-[3rem] lg:mt-28">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-11">
          {cardData.map((card, index) => (
            <a
              key={index}
              href={card.href}
              className="card relative group w-full h-[290px] overflow-hidden rounded-md flex flex-col border border-date/20 "
            >
              <div
                className="w-full h-[62%] bg-center bg-cover bg-no-repeat transition-transform duration-300 ease-in-out group-hover:scale-105 overflow-hidden"
                style={{ backgroundImage: `url(${card.image})` }}
              ></div>
              <div className="w-full h-[38%] bg-green/5 text-black1/80 flex flex-col justify-center pb-0 px-4 relative transition-all duration-300 group-hover:bg-green/10 group-hover:text-black1/80">
                <div className="relative z-10">
                  <h2 className="text-[18px] capitalize font-semibold mb-2 frank">
                    {card.title}
                  </h2>
                  <p className="text-sm text-left text-lightgray group-hover:text-lightgray transition-colors duration-500">
                    {truncateText(card.description, isSmallScreen ? 50 : 200)}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EssentialsCards;
