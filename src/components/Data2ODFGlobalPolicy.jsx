import Data2ODFGlobalPolicyCards from "./Data2ODFGlobalPolicyCards";
import Data2ODFGlobalPolicyChart from "./Data2ODFGlobalPolicyChart";

const Data2ODFGlobalPolicy = ({ data }) => {
  return (
    <div className="border border-[#373535] rounded-lg shadow-md p-7 px-7 mt-14">
      <h1 className="font-bold text-white text-xl">
        3. {data.nuclearPolicyChart.title}
      </h1>
      <p className="text-white/35 text-[14px] mt-2">
        {data.nuclearPolicyChart.introduction}
      </p>
      <p className="mt-1 font-light text-white/70 text-sm">
        source:{" "} World Nuclear News, Bloomberg, Sprott Asset Management LP; WMC Energy
      </p>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-1 gap-7 ">
        <Data2ODFGlobalPolicyCards data={data} />

        {/* <a href="/global-policy-initiatives">
          <Data2ODFGlobalPolicyChart data={data} />
        </a> */}
      </div>
    </div>
  );
};

export default Data2ODFGlobalPolicy;
