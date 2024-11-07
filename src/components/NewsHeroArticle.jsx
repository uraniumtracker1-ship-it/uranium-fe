import React from "react";

const NewsHeroArticle = () => {
  return (
    <div className="relative w-full h-screen min-h-[600px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage:
            "url('https://cdn.pixabay.com/photo/2014/05/21/22/28/old-newspaper-350376_640.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black1 via-black1/70 to-black1/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full text-center px-4 md:px-8 max-w-6xl mx-auto frank">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white my-8">
          Google to buy power for AI needs from small modular nuclear reactor
          company Kairos
        </h1>

        <p className="text-[16px] text-white mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus{" "}
          <span className="font-semibold">lacinia</span> nibh vitae facilisis
          venenatis.
        </p>

        <div className="space-y-4 text-white/90 text-[16px] max-w-3xl">
          <p className="italic">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim <span className="font-semibold">veniam</span>.
          </p>

          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Visit{" "}
            <span className="text-lime1 text-[16px] hover:text-lime2 cursor-pointer">
              Lorem Ipsum
            </span>
            .
          </p>

          <p>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum. Read more at{" "}
            <span className="text-lime1 text-[16px] hover:text-lime2 cursor-pointer">
              Dolor Sit
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsHeroArticle;
