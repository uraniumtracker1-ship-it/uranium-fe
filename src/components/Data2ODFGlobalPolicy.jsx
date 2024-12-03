import Data2ODFGlobalPolicyCards from "./Data2ODFGlobalPolicyCards";
import Data2ODFGlobalPolicyChart from "./Data2ODFGlobalPolicyChart";

const Data2ODFGlobalPolicy = ({ data }) => {
  return (
    <div className="border border-date/20 rounded-lg p-7 px-7 mt-14">
      <h1 className="font-bold text-black1/90 text-xl">
        2. Global Policy Initiatives Supporting Nuclear
      </h1>
      <p className="text-lightgray text-[14px] mt-2">
        {data.nuclearPolicyChart.introduction}
      </p>
      <p className="mt-1 font-medium text-date text-sm">
        source: World Nuclear News, Bloomberg, Sprott Asset Management LP; WMC
        Energy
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
