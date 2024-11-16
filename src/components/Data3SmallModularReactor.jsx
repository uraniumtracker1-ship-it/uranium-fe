import img from "../assets/SMR.png";

const Data3SmallModularReactor = () => {
  return (
    <div className="bg-green/10 py-24 pb-28 -mb-[13rem] px-1 md:px-20 w-full mt-20 overflow-hidden">
      <h1 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitaliz">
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
