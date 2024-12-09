import React from "react";

const E9Books = () => {
  const books = [
    {
      title:
        "A Bright Future: How Some Countries Have Solved Climate Change and the Rest Can Follow",
      link: "https://www.goodreads.com/book/show/40223272-a-bright-future?from_search=true&from_srp=true&qid=TPX1fzYqPt&rank=1",
      author: "Joshua Goldstein and Staffan Qvist",
      description:
        "This book examines how certain countries have successfully tackled climate change by embracing nuclear power, offering a roadmap for others to follow in transitioning to low-carbon energy.",
    },
    {
      title:
        "Atomic Adventures: Secret Islands, Forgotten N-Rays, and Isotopic Murder: A Journey into the Wild World of Nuclear Science",
      link: "https://www.goodreads.com/book/show/32191825-atomic-adventures?from_search=true&from_srp=true&qid=YyFB0KB1nl&rank=1",
      author: "James Mahaffey",
      description:
        "This book takes readers on a fascinating journey through the lesser-known and quirky history of nuclear science, exploring its strange discoveries, secret projects, and unexpected impacts on the world.",
    },
    {
      title: "Climate Gamble: Is Anti-Nuclear Activism Endangering Our Future?",
      link: "https://climategamble.net/",
      author: "Rauli Partanen, Janne Korhonen",
      description:
        "This book argues that anti-nuclear activism undermines efforts to combat climate change, emphasizing the importance of nuclear energy as a sustainable and reliable low-carbon solution.",
    },
    {
      title:
        "Half-Lives and Half-Truths: Confronting the Radioactive Legacies of the Cold War",
      link: "https://www.goodreads.com/book/show/1282113.Half_Lives_and_Half_Truths?from_search=true&from_srp=true&qid=P4irYWCKOo&rank=1",
      author: "Barbara Rose Johnston",
      description:
        "This book examines the enduring radioactive legacies of the Cold War, highlighting the environmental, health, and social consequences of nuclear weapons development and testing.",
    },
    {
      title: "How to Drive a Nuclear Reactor",
      link: "https://link.springer.com/book/10.1007/978-3-030-33876-3",
      author: "Colin Tucker",
      description:
        "This book provides a clear and accessible guide to the principles and operations of nuclear reactors, demystifying the technology for both professionals and enthusiasts.",
    },
    {
      title: "Megawatts and Megatons: A Turning Point in the Nuclear Age",
      link: "https://en.wikipedia.org/wiki/Megawatts_and_Megatons",
      author: "Richard Garwin and Georges Charpak",
      description:
        "This book explores the dual role of nuclear technology in energy production and weaponry, highlighting its profound implications for global security and the future of energy.",
    },
    {
      title: "Nuclear War and Environmental Catastrophe",
      link: "https://www.goodreads.com/book/show/15792593-nuclear-war-and-environmental-catastrophe?from_search=true&from_srp=true&qid=9ajl32gFwi&rank=1",
      author: "Noam Chomsky and Laray Polk",
      description:
        "This book explores the devastating environmental and societal consequences of nuclear war, emphasizing the urgent need for disarmament and sustainable global policies to prevent catastrophe.",
    },
    {
      title:
        "Plutopia: Nuclear Families, Atomic Cities, and the Great Soviet and American Plutonium Disasters",
      link: "https://www.goodreads.com/book/show/16248513-plutopia?from_search=true&from_srp=true&qid=wGcH10fYnw&rank=1",
      author: "Kate Brown",
      description:
        "This book explores the parallel histories of American and Soviet plutonium production sites, revealing the environmental and human costs of the nuclear arms race and the contrasting lives of the communities built around them.",
    },
    {
      title: "Seeing The Light: The case for nuclear power in the 21st century",
      link: "https://scottlmontgomery.com/seeing-the-light/",
      author: "Scott Montgomery",
      description:
        "This book delves into the history and future of energy transitions, exploring how societies adopt new energy sources and the role these shifts play in shaping modern civilization.",
    },
    {
      title: "Shorting the Grid: The Hidden Fragility of Our Electric Grid",
      link: "https://www.goodreads.com/book/show/55716079-shorting-the-grid",
      author: "Meredith Angwin",
      description:
        "This book examines the hidden vulnerabilities of modern electric grids, highlighting the risks of over-reliance on renewables, market deregulation, and centralized control.",
    },
    {
      title: "The Curve of Binding Energy",
      link: "https://www.goodreads.com/book/show/54968.The_Curve_Of_Binding_Energy?from_search=true&from_srp=true&qid=YAy47zIHhR&rank=1",
      author: "John McPhee",
      description:
        "This book explores the life and work of physicist Ted Taylor, delving into the science of nuclear energy, the risks of nuclear weapons, and the challenges of balancing innovation with global security.",
    },
    {
      title: "The Dark Horse: Nuclear Power and Climate Change",
      link: "https://www.amazon.com/Dark-Horse-Nuclear-Climate-Change-ebook/dp/B0897V374D/",
      author: "Rauli Partanen, Janne Korhonen",
      description:
        "This book explores how nuclear power can play a crucial role in addressing climate change, challenging misconceptions and advocating for its potential as a reliable, low-carbon energy source.",
    },
    {
      title: "The Rise of Nuclear Fear",
      link: "https://www.goodreads.com/book/show/13601839-the-rise-of-nuclear-fear",
      author: "Spencer R. Weart",
      description:
        "This book explores the origins and evolution of societal fear surrounding nuclear technology, examining its cultural, political, and psychological impacts throughout history.",
    },
    {
      title:
        "The Wretched Atom: America's Global Gamble with Peaceful Nuclear Technology",
      link: "https://www.goodreads.com/book/show/55332382-the-wretched-atom?from_search=true&from_srp=true&qid=tTPjaNC8Y5&rank=1",
      author: "Jacob Darwin Hamblin",
      description:
        "This book examines America's promotion of peaceful nuclear technology during the Cold War, highlighting its geopolitical ambitions, risks, and unintended consequences on global security and development.",
    },
    {
      title: "Under the Cloud: The Decades of Nuclear Testing",
      link: "https://www.goodreads.com/book/show/693209.Under_the_Cloud?from_search=true&from_srp=true&qid=ZuRCUikKbV&rank=1",
      author: "Richard L. Miller",
      description:
        "This book chronicles the history of nuclear testing, detailing its environmental, political, and human impacts over decades of development and global power struggles.",
    },
    {
      title:
        "Yellow Dirt: An American Story of a Poisoned Land and a People Betrayed",
      link: "https://www.goodreads.com/book/show/8528727-yellow-dirt?from_search=true&from_srp=true&qid=He5awVlyH7&rank=1",
      author: "Judy Pasternak",
      description:
        "This book tells the story of uranium mining on Navajo land, exposing the environmental devastation, health crises, and systemic betrayal faced by the Navajo people.",
    },
  ];

  return (
    <div>
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-7">
        Books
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

export default E9Books;
