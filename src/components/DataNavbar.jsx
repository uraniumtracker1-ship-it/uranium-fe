import { useState, useEffect } from "react";

const DataNavbar = () => {
  const [activeLink, setActiveLink] = useState("#"); // Default active link to 'All Categories'

  // Function to handle active link
  const handleLinkClick = (href) => {
    setActiveLink(href);
  };

  // Scroll event to keep the active link based on scrolling position
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "#",
        "#pricepremium",
        "#demanddatabase",
        "#supply",
        "#etf",
        "#miscelaneous",
      ];
      let activeSection = "#";
      sections.forEach((section) => {
        const element = document.querySelector(section);
        if (element && window.scrollY >= element.offsetTop - 60) {
          activeSection = section;
        }
      });
      setActiveLink(activeSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="fixed top-20 z-50 w-full py-3 bg-zinc-800/2 bg-lime2 text-black1 flex flex-col lg:flex-row justify-between items-center px-6 lg:px-20">
      <ul className="flex justify-between min-w-[65%] mx-auto border-white/10 flex-wrap items-center text-[14px] font-semibold uppercase">
        <li>
          <a
            className={`${
              activeLink === "#" ? "text-black1" : "text-black1/70"
            } hover:text-black1`}
            href="#"
            onClick={() => handleLinkClick("#")}
          >
            All Categories
          </a>
        </li>
        <li>
          <a
            className={`${
              activeLink === "#pricepremium" ? "text-black1" : "text-black1/70"
            } hover:text-black1`}
            href="#pricepremium"
            onClick={() => handleLinkClick("#pricepremium")}
          >
            Price and Premiums
          </a>
        </li>
        <li>
          <a
            className={`${
              activeLink === "#demanddatabase"
                ? "text-black1"
                : "text-black1/70"
            } hover:text-black1`}
            href="#demanddatabase"
            onClick={() => handleLinkClick("#demanddatabase")}
          >
            Demand Database
          </a>
        </li>
        <li>
          <a
            className={`${
              activeLink === "#supply" ? "text-black1" : "text-black1/70"
            } hover:text-black1`}
            href="#supply"
            onClick={() => handleLinkClick("#supply")}
          >
            Supply
          </a>
        </li>
        <li>
          <a
            className={`${
              activeLink === "#etf" ? "text-black1" : "text-black1/70"
            } hover:text-black1`}
            href="#etf"
            onClick={() => handleLinkClick("#etf")}
          >
            ETF/Trust Holdings
          </a>
        </li>
        <li>
          <a
            className={`${
              activeLink === "#miscelaneous" ? "text-black1" : "text-black1/70"
            } hover:text-black1`}
            href="#miscelaneous"
            onClick={() => handleLinkClick("#miscelaneous")}
          >
            Miscellaneous
          </a>
        </li>
      </ul>
    </div>
  );
};

export default DataNavbar;
