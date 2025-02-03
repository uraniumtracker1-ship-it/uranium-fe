import map from "../assets/DataPage_Img/Nuclear-reactor-transparent.png";

const Data2NuclearReactorTable = () => {
  return (
    <div className="bg-zinc-800/2  border-date/20 rounded-lg">
      <div>
        <h1 className="font-semibold text-black1/90 text-lg lg:text-xl mt-2">
          Nuclear Reactor by Region
        </h1>
        <p className="text-lightgray text-sm lg:text-[15px] mt-2 font-normal">
          Reactor Database – Nuclear Reactors in the World Today.
          <br /> The table below shows the number of operational,
          under-construction, and planned nuclear reactors across various
          regions.
        </p>

        <p className="mt-2 font-medium text-date text-xs lg:text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green2 transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
      </div>

      {/* Responsive image */}
      <div className="mt-10 h-[320px] w-full md:scale-110">
        <img
          className="w-full h-full object-contain"
          src={map}
          alt="Nuclear Reactor Map"
        />
      </div>
    </div>
  );
};

export default Data2NuclearReactorTable;
