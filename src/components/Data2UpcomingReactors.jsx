import Data2ReactorNuclear from "./Data2ReactorNuclear";

const Data2UpcomingReactors = ({ reactorNuclearData }) => {
  return (
    <div className="bg-black1 p-4 sm:p-6 sm:px-8 rounded-sm w-full">
      {" "}
      {/* Make div full width */}
      <h1 className="font-bold text-white frank">Upcoming Reactor</h1>
      <Data2ReactorNuclear data={reactorNuclearData} />
    </div>
  );
};

export default Data2UpcomingReactors;
