import img from "../assets/SMR.png";

const Data3SmallModularReactor = () => {
  return (
    <div className="bg-green/10 py-10 pb-28 -mb-[13rem] px-1 md:px-20 w-full my-20 overflow-hidden">
      <h1 className="flex frank items-center text-xl md:text-2xl font-bold text-black1/80 capitaliz">
        {/* SMRs */}
      </h1>
      <div className="w-full h-auto mt-10">
        <img
          className="w-full h-auto object-contain md:scale-125 md:h-[80vh]"
          src={img}
          alt="Small Modular Reactor Image"
        />
      </div>
    </div>
  );
};

export default Data3SmallModularReactor;
