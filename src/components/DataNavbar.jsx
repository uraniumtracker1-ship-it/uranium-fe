import { useState, useEffect } from "react";

const DataNavbar = () => {
  const [activeLink, setActiveLink] = useState("#"); // Default active link to 'All Categories'

  // Function to handle active link
  const handleLinkClick = (event, href) => {
    event.preventDefault(); // Prevent default behavior
    setActiveLink(href);

    // Get the target element
    const targetElement = document.querySelector(href);

    // Scroll to the target element with an offset
    if (targetElement) {
      const offset = 130; // Adjust this value to match your navbar height
      const elementPosition =
        targetElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Scroll event to keep the active link based on scrolling position
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "#pricepremium",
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
    <div className="sticky top-20 z-[10000] w-full py-3 bg-zinc-800/2 bg-lime2 text-black1 flex flex-col lg:flex-row justify-between items-center px-6 lg:px-20">
      <ul className="flex justify-between min-w-[65%] mx-auto border-white/10 flex-wrap items-center text-[13.9px] font-bold uppercase">
        <li>
          <a
            className={`${
              activeLink === "#" ? "text-black1" : "text-black1/70"
            } hover:text-black1`}
            href="#pricepremium"
            onClick={(event) => handleLinkClick(event, "#pricepremium")}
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
            onClick={(event) => handleLinkClick(event, "#pricepremium")}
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
            onClick={(event) => handleLinkClick(event, "#demanddatabase")}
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
            onClick={(event) => handleLinkClick(event, "#supply")}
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
            onClick={(event) => handleLinkClick(event, "#etf")}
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
            onClick={(event) => handleLinkClick(event, "#miscelaneous")}
          >
            Miscellaneous
          </a>
        </li>
      </ul>
    </div>
  );
};

export default DataNavbar;
