import { useState, useEffect } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Data1UraniumSpotPrice from "../../components/Data1UraniumSpotPrice";
import Loader from "../../components/Loader";
import { SPOT_PRICE_INNER_CHART } from "../../api/uraniumAPI";
import SEO from "../../components/SEO";

const Data1USP = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSpotPriceData = async () => {
      try {
        const response = await fetch(SPOT_PRICE_INNER_CHART); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSpotPriceData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!data || data.length === 0) {
    return <div>No data available</div>;
  }

  const { spot_price, long_term_price } = data[0] || {};

  return (
    <>
      <SEO
        title="U3O8 3-Year Spot Price Overview | Uranium Market Trends & Analysis"
        description="Explore the 3-year uranium (U3O8) spot price trends, market fluctuations, and factors driving uranium pricing. Stay informed on long-term uranium market movements."
        keywords="U3O8 spot price, Uranium 3-year price trends, Uranium market analysis, Long-term uranium pricing, Nuclear energy investment, Uranium market fluctuations"
        path="/uranium-spot-price"
      />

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
            reliable and clean power source...
          </p>
        </div>

        {/* Chart */}
        <div className="md:mt-[3.9rem] md:px-20">
          <Data1UraniumSpotPrice fontSize={13} legend={true} height={350} />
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
                      {[2020, 2021, 2022, 2023, 2024, 2025].map((year) => (
                        <th
                          key={year}
                          className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]"
                        >
                          {year}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {spot_price &&
                      Object.keys(spot_price).map((month) => (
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
                                {price || "N/A"}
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
                      {[2020, 2021, 2022, 2023, 2024, 2025].map((year) => (
                        <th
                          key={year}
                          className="text-start border-b border-date/10 px-4 py-2 uppercase text-[13px]"
                        >
                          {year}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {long_term_price &&
                      Object.keys(long_term_price).map((month) => (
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
                                {price || "N/A"}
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
