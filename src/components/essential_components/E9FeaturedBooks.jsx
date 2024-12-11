import React from "react";
import b1 from "../../assets/e9FeaturedBooks/b1.jpg";
import b2 from "../../assets/e9FeaturedBooks/b2.jpg";
import b3 from "../../assets/e9FeaturedBooks/b3.jpg";
import b4 from "../../assets/e9FeaturedBooks/b4.gif";
import b5 from "../../assets/e9FeaturedBooks/b5.png";

const E9FeaturedBooks = () => {
  const books = [
    {
      title: "Power to Save the World: The Truth About Nuclear Energy",
      link: "https://www.goodreads.com/book/show/1906869.Power_to_Save_the_World",
      author: "Gweneth Cravens",
      img: b1,
      description:
        "This book reveals the potential of nuclear energy to address climate change and global energy demands, challenging misconceptions and advocating for its wider acceptance.",
    },
    {
      title:
        "The Road to Yucca Mountain: The Development of Radioactive Waste Policy in the United States",
      link: "https://www.goodreads.com/book/show/6893616-the-road-to-yucca-mountain?from_search=true&from_srp=true&qid=IoOsgr1Hgz&rank=1",
      author: "J. Samuel Walker",
      img: b2,
      description:
        "This book traces the history and challenges of developing radioactive waste policy in the United States, focusing on the contentious journey toward establishing Yucca Mountain as a nuclear waste repository.",
    },
    {
      title: "Uranium: War, Energy, and the Rock That Shaped the World",
      link: "https://www.goodreads.com/book/show/5501275-uranium?from_search=true&from_srp=true&qid=aGhKC6M29B&rank=1",
      author: "Tom Zoellner",
      img: b3,
      description:
        "This book traces the history of uranium, exploring its dual role in fueling both war and energy, and its profound impact on geopolitics, science, and the environment.",
    },
    {
      title: "Molten Salt Reactors and Thorium Energy",
      link: "https://www.sciencedirect.com/book/9780081011263/molten-salt-reactors-and-thorium-energy",
      author: "Thomas J. Dolan (editor)",
      img: b4,
      description:
        "This publication provides a comprehensive overview of molten salt reactor (MSR) technology, exploring its potential as a safer, efficient, and versatile alternative to conventional nuclear reactors, with applications ranging from power generation to industrial processes, and emphasizing its global research progress and thorium fuel utilization.",
    },
    {
      title: "The Future of Nuclear Energy in a Carbon-Constrained World",
      link: "https://energy.mit.edu/research/future-nuclear-energy-carbon-constrained-world/",
      author: "MIT",
      img: b5,
      description:
        "This MIT study examines the potential of nuclear energy to significantly reduce carbon emissions, emphasizing the necessity for policy reforms, cost-effective technologies, and standardized practices to enhance its role in a carbon-constrained world.",
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Featured
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-x-12 gap-2 ">
        {books.map((book) => (
          <div
            key={book.id}
            className="rounded-sm bg-green/0 pb-5 border-  cursor-pointer hover:underline"
            onClick={() => window.open(book.link, "_blank")}
          >
            {/* img  */}
            <img
              src={book.img}
              alt={book.title}
              className="w-full h-[330px] object-bottom object-cover rounded border"
              onError={(e) => {
                console.error("Thumbnail failed to load for:", book.id);
                e.target.onerror = null;
                e.target.src =
                  "https://png.pngtree.com/png-vector/20190820/ourmid/pngtree-no-image-vector-illustration-isolated-png-image_1694547.jpg";
              }}
            />
            {/* book Title */}
            <h3 className="text-[19px] text-black1/90 font-medium mt-2 ">
              {book.title}
            </h3>
            <p className="text-date text-xs">{book.author}</p>
            {/* <p className="text-lightgray font-light text-[16px] mt-2">
              {book.description}
            </p> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default E9FeaturedBooks;
