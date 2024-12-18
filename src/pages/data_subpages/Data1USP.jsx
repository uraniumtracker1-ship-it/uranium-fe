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
        <div className="pt-10 md:pt-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            U3O8 3-Year Spot Price Overview
          </h1>

          <p className="text-lightgray font-normal mt-5">
            From March 17, 2021, to July 30, 2024, uranium spot prices have
            exhibited a strong upward trend, with notable fluctuations. Starting
            around $30 in early 2021, prices climbed due to increasing demand,
            supply constraints, and renewed interest in nuclear energy. By the
            end of 2021, prices had risen to approximately $50.
          </p>
          <br />
          <p className="text-lightgray font-normal">
            In 2022, uranium prices continued to fluctuate, peaking around $70
            before settling at $60 by year-end. This volatility was influenced
            by geopolitical tensions and shifts in energy markets. The trend of
            rising prices persisted into 2023, with prices reaching a record
            high of $105 in November, driven by heightened demand, supply
            shortages, and favorable nuclear energy policies. However, in 2024,
            prices saw a correction, starting at $90 and ending at $75, as
            supply and demand began to rebalance.
          </p>
          <br />
          <p className="text-lightgray font-normal">
            Overall, from early 2021 to late 2023, uranium prices experienced a
            significant range from $30 to $105, illustrating the impact of
            global energy transitions and geopolitical events on the market.
          </p>
        </div>

        {/* Chart */}
        <div className="md:mt-[3.9rem] md:px-20">
          <Data1UraniumSpotPrice data={spotPriceData} fontSize={13} legend={true} height={350} />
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
