import TableUraniumStocksLatest from "./TableUraniumStocksLatest";

const HomeUraniumStocksLatest = ({ uraniumStocksLatestData }) => {
  // console.log(uraniumStocksLatestData);
  return (
    <div className="pb-32 pt-0 bg-[#161616] px-6 md:px-10 lg:px-20 flex flex-col lg:flex-row justify-between items-start overflow-x-hidden">
      <TableUraniumStocksLatest homeData={uraniumStocksLatestData} />
    </div>
  );
};

export default HomeUraniumStocksLatest;
