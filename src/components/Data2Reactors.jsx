import Data2ReactorOperable from "./Data2ReactorOperable";

const Data2Reactors = ({ reactorOperableData }) => {
  return (
    <div className="bg-black1 p-4 sm:p-6 sm:px-8 rounded-sm w-full">
      <h1 className="font-bold text-white frank">Reactor</h1>
      <Data2ReactorOperable data={reactorOperableData} />
    </div>
  );
};

export default Data2Reactors;
