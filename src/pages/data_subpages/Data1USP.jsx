import { useContext } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Data1UraniumSpotPrice from "../../components/Data1UraniumSpotPrice";
import Loader from "../../components/Loader";
import { DataContext } from "../../context/DataContext";

const Data1USP = () => {
  const { spotPriceData, loading, error } = useContext(DataContext);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  const data = spotPriceData[0] || {};
  const { spot_price, long_term_price } = data;

  return (
    <>
      <DataBreadcrumb
        link={"/uranium-spot-price"}
        title={"Uranium Spot Price"}
      />

      <div className="py-16 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        <div className="pt-10 md:pt-20 md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            U3O8 3-Year Spot Price Overview
          </h1>

          <p className="text-lightgray font-normal mt-5">
            The uranium spot price has experienced significant movement over the
            past year, reflecting growing interest in nuclear energy as a
            reliable and clean power source. After reaching a multi-year high in
            February 2024, driven by supply constraints and increasing demand,
            prices have shown fluctuations influenced by geopolitical events and
            evolving energy policies. Despite these variations, the long-term
            outlook for uranium remains strong, with many countries reinvesting
            in nuclear energy to meet their climate goals and ensure energy
            security.
          </p>
        </div>

        {/* Chart */}
        <div className="md:mt-[3.9rem] md:px-20">
          <Data1UraniumSpotPrice
            data={spotPriceData}
            fontSize={13}
            legend={true}
            height={350}
          />
        </div>

        {/* Detail */}
        <div className="mt-12">
          {/* Tables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 mb-16">
            {/* Spot Price Table */}
            <div>
              <h2 className="text-[17px] text-black1/90 font-semibold mb-4 mt-3">
                Spot Price
              </h2>
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-start border border-date/20 bg-whitw rounded-lg p-3">
                  <thead>
                    <tr>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        Month
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2020
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2021
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2022
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2023
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2024
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2025
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.keys(spot_price || {}).map((month) => (
                      <tr key={month}>
                        <td className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-lightgray font-normal">
                          {month}
                        </td>
                        {Object.values(spot_price[month]).map(
                          (price, index) => (
                            <td
                              key={index}
                              className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-lightgray font-normal"
                            >
                              {price}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Long Term Price Table */}
            <div>
              <h2 className="text-[17px] text-black1/90 font-semibold mb-4 mt-3">
                Long Term Price
              </h2>
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-start border border-date/20 bg-white rounded-lg p-3">
                  <thead>
                    <tr>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        Month
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2020
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2021
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2022
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2023
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2024
                      </th>
                      <th className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]">
                        2025
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.keys(long_term_price || {}).map((month) => (
                      <tr key={month}>
                        <td className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-light">
                          {month}
                        </td>
                        {Object.values(long_term_price[month]).map(
                          (price, index) => (
                            <td
                              key={index}
                              className="text-start border-b border-date/10 px-4 py-2 text-[13px] text-date font-light"
                            >
                              {price}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Data1USP;
