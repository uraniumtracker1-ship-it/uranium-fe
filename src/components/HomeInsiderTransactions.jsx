import TableInsiderTransactions from "./TableInsiderTransactions";

const HomeInsiderTransactions = ({ insiderTransactionsData }) => {
  return (
    <div className="pb-32 pt-0 bg-[#161616] px-6 md:px-10 lg:px-20 flex flex-col lg:flex-row justify-between items-start overflow-x-hidden">
      <TableInsiderTransactions homeData={insiderTransactionsData} />
    </div>
  );
};

export default HomeInsiderTransactions;
