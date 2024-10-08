import img from "../assets/SMR.png";

const Data3SmallModularReactor = () => {
  return (
    <div className="bg-zinc-800/20 py-24 pb-28 -mb-[6.9rem] px-1 md:px-20 w-full mt-20 overflow-hidden">
      <h1 className="font-bold frank text-white text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit">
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
