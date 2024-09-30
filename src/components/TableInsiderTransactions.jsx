const TableInsiderTransactions = ({ homeData }) => {
  // Helper function to determine the color based on the value
  const getColorClass = (value) => {
    return value < 0 ? "text-red-500" : "text-green-500";
  };

  // Make sure that homeData and homeData exist
  if (!homeData) {
    return <p>Loading...</p>;
  }

  //   console.log(homeData);
  return (
    <div className="w-full  mb-10 lg:mb-0" id="uranium-table-section">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Uranium Insider Transactions
      </h2>

      <div id="uranium-compo" className="overflow-x-auto">
        <div className="component-uranium" id="uranium-stocks">
          <div className="max-h-[575px] overflow-y-auto">
            <table className="w-full uranium-stocks-table min-w-[600px]">
              <thead className="bg-bg text-white/30 border-b border-white/10">
                <tr>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Country
                  </th>
                  <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Owned
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Filled Date
                  </th>
                  <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                    Transaction Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-bg text-gray-300">
                {homeData.map((data) => (
                  <tr
                    key={data.id}
                    className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
                  >
                    <td className="px-4 py-[16px]">{data.country}</td>
                    <td className="px-5 py-[16px] font-semibold">
                      {data.ticker}
                    </td>
                    <td className="px-5 py-[16px] text-[14px] w-[40%]">
                      {data.title}
                    </td>
                    <td className="px-4 py-[16px]">{data.price}</td>
                    <td className="px-4 py-[16px]">{data.qty}</td>
                    {/* <td
                    className={`px-4 py-[16px] ${getColorClass(
                      parseFloat(data.qty)
                    )}`}
                  >
                    {parseFloat(data.qty).toFixed(2)}%
                  </td> */}
                    <td className="px-4 py-[16px]">{data.owned}</td>
                    <td className="px-4 py-[16px]">{data.filled_date}</td>
                    <td className="px-4 py-[16px]">{data.transaction_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableInsiderTransactions;
