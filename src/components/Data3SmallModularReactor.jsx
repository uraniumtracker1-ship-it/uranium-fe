import img from "../assets/small-modular-reactor.png";

const Data3SmallModularReactor = () => {
  return (
    <div className="bg-black1 p-6 px-8 rounded-sm w-full">
      <h1 className="font-bold text-white frank">Small Modular Reactor</h1>
      <div className="w-auto h-[110vh] mt-10">
        <img
          className="w-full h-full object-contain"
          src={img}
          alt="Small Modular Reactor Image"
        />
      </div>
    </div>
  );
};

export default Data3SmallModularReactor;
