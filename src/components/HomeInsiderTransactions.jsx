import TableInsiderTransactions from "./TableInsiderTransactions";

const HomeInsiderTransactions = ({ insiderTransactionsData }) => {
  const isDataAvailable =
    insiderTransactionsData &&
    Array.isArray(insiderTransactionsData) &&
    insiderTransactionsData.length > 0;

  return (
    <div className="pb-32 pt-5 bg-[#161616] px-6 md:px-10 lg:px-20 flex flex-col items-start overflow-x-hidden">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Uranium Insider Transactions
      </h2>

      {isDataAvailable ? (
        <>
          <TableInsiderTransactions
            homeData={insiderTransactionsData}
            rows={10}
          />
          <div className="flex w-full justify-center">
            <a
              className="text-center text-white/40 hover:text-lime2 transition-all duration-200 w-fit text-sm"
              href="/investments"
            >
              See More
            </a>
          </div>
        </>
      ) : (
        <div className="text-white text-start w-full">No data available</div>
      )}
    </div>
  );
};

export default HomeInsiderTransactions;
