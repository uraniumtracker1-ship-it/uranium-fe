import img from "../assets/SMR.png";

const Data3SmallModularReactor = () => {
  return (
    <div className="bg-black1 w-full mt-20 overflow-hidden">
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/80 to-transparent py-1 pl-4 pr-14 w-fit">
        Small Modular Reactor
      </h1>
      <div className="w-full h-auto mt-10">
        <img
          className="w-full h-auto object-contain md:scale-125 md:h-[90vh]"
          src={img}
          alt="Small Modular Reactor Image"
        />
      </div>
    </div>
  );
};

export default Data3SmallModularReactor;
