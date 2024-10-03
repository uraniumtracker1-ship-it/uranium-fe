import img from "../assets/SMR.png";

const Data3SmallModularReactor = () => {
  return (
    <div className="bg-black1  w-full mt-20">
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/80 to-transparent py-1 pl-4 pr-14 w-fit">
        Small Modular Reactor
      </h1>
      <div className="w-auto h-[100vh] mt-10">
        <img
          className="w-full h-full scale-110 object-contain"
          src={img}
          alt="Small Modular Reactor Image"
        />
      </div>
    </div>
  );
};

export default Data3SmallModularReactor;
