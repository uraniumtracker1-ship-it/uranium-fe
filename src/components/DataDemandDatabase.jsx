import React, { useEffect, useState } from "react";
import Data2AgeOfReactors from "./Data2AgeOfReactors";
import Data2NuclearElectricity from "./Data2NuclearElectricity";
import Data2NuclearReactor from "./Data2NuclearReactor";
import Data2OtherDemandFactors from "./Data2OtherDemandFactors";
import Data2Reactors from "./Data2Reactors";
import Data2UpcomingReactors from "./Data2UpcomingReactors";
import Data2PrimaryEnergyConsumption from "./Data2PrimaryEnergyConsumption";

const DataDemandDatabase = () => {
  // State variables for fetched data
  const [reactorNuclearData, setReactorNuclearData] = useState(null);
  const [reactorOperableData, setReactorOperableData] = useState(null);
  const [electricityDemandData, setElectricityDemandData] = useState(null);
  const [nationsCommittingData, setNationsCommittingData] = useState(null);
  const [globalPolicyData, setGlobalPolicyData] = useState(null);
  const [aiDataCenterData, setAiDataCenterData] = useState(null);
  const [nucleaReactorData, setNucleaReactorData] = useState(null);

  // State variables to track data availability
  const [reactorNuclearError, setReactorNuclearError] = useState(false);
  const [reactorOperableError, setReactorOperableError] = useState(false);
  const [electricityDemandError, setElectricityDemandError] = useState(false);
  const [nationsCommittingError, setNationsCommittingError] = useState(false);
  const [globalPolicyError, setGlobalPolicyError] = useState(false);
  const [aiDataCenterError, setAiDataCenterError] = useState(false);
  const [nucleaReactorError, setNucleaReactorError] = useState(false);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Function to fetch data from APIs
  const fetchData = async () => {
    setLoading(true); // Set loading to true at the start
    try {
      const responses = await Promise.all([
        fetch("https://web-production-d96b.up.railway.app/reactor/nuclear/"),
        fetch("https://web-production-d96b.up.railway.app/reactor/operable/"),
        fetch(
          "https://web-production-d96b.up.railway.app/other-demand/future-estimated-electricity/"
        ),
        fetch(
          "https://web-production-d96b.up.railway.app/other-demand/nations-committing/"
        ),
        fetch(
          "https://web-production-d96b.up.railway.app/other-demand/global-policy/"
        ),
        fetch(
          "https://web-production-d96b.up.railway.app/other-demand/ai-data-center/"
        ),
        fetch(
          "https://web-production-d96b.up.railway.app/other-demand/nuclear-reactor/"
        ),
      ]);

      // Check each response and update the state accordingly
      const [
        reactorNuclearResponse,
        reactorOperableResponse,
        electricityDemandResponse,
        nationsCommittingResponse,
        globalPolicyResponse,
        aiDataCenterResponse,
        nucleaReactorResponse,
      ] = responses;

      if (!reactorNuclearResponse.ok) {
        setReactorNuclearError(true);
      } else {
        setReactorNuclearData(await reactorNuclearResponse.json());
      }

      if (!reactorOperableResponse.ok) {
        setReactorOperableError(true);
      } else {
        setReactorOperableData(await reactorOperableResponse.json());
      }

      if (!electricityDemandResponse.ok) {
        setElectricityDemandError(true);
      } else {
        setElectricityDemandData(await electricityDemandResponse.json());
      }

      if (!nationsCommittingResponse.ok) {
        setNationsCommittingError(true);
      } else {
        setNationsCommittingData(await nationsCommittingResponse.json());
      }

      if (!globalPolicyResponse.ok) {
        setGlobalPolicyError(true);
      } else {
        setGlobalPolicyData(await globalPolicyResponse.json());
      }

      if (!aiDataCenterResponse.ok) {
        setAiDataCenterError(true);
      } else {
        setAiDataCenterData(await aiDataCenterResponse.json());
      }

      if (!nucleaReactorResponse.ok) {
        setNucleaReactorError(true);
      } else {
        setNucleaReactorData(await nucleaReactorResponse.json());
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false); // Set loading to false after data fetch is complete
    }
  };

  // Fetch data when the component mounts
  useEffect(() => {
    fetchData();
  }, []); // Empty dependency array means this runs once on mount

  if (loading) {
    return <div className="px-6 md:px-20">Loading...</div>; // Optional loading state
  }

  return (
    <div
      id="demanddatabase"
      className="border- border-white/10  py-8 rounded-md"
    >
      <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
        <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[280px] font-bold text-black1/90 frank">
          Demand Database
        </h2>
        <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
        {/* Green Border Line with 50% width */}
      </div>
      <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-8">
        A detailed overview of key nuclear energy metrics and reactor data. It
        features several charts, including global Nuclear Electricity
        Generation, showing a modest recovery in 2023 after previous declines,
        with France's contribution highlighted.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 sm:gap-10">
        {reactorOperableError ? (
          <div>Data Unavailable</div>
        ) : (
          <Data2Reactors reactorOperableData={reactorOperableData} />
        )}

        {/* {reactorNuclearError ? (
          <div>Data Unavailable</div>
        ) : (
          <Data2UpcomingReactors reactorNuclearData={reactorNuclearData} />
        )} */}
        <Data2OtherDemandFactors
          electricityDemandData={
            electricityDemandError ? null : electricityDemandData
          }
          nationsCommittingData={
            nationsCommittingError ? null : nationsCommittingData
          }
          globalPolicyData={globalPolicyError ? null : globalPolicyData}
          aiDataCenterData={aiDataCenterError ? null : aiDataCenterData}
        />

        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 px-6 md:px-20 mt-20">
          <a href="/demand-nuclear-electricity">
            <Data2NuclearElectricity fontSize={1}/>
          </a>
          {/* <a href="/demand-nuclear-reactor"> */}
          {nucleaReactorError ? (
            <div>Data Unavailable</div>
          ) : (
            <Data2NuclearReactor data={nucleaReactorData} />
          )}
          {/* </a> */}
          <Data2AgeOfReactors/>
        </div>

        <Data2PrimaryEnergyConsumption />
      </div>
    </div>
  );
};

export default DataDemandDatabase;
