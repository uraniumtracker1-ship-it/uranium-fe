import TableInsiderTransactions from "./TableInsiderTransactions";

const HomeInsiderTransactions = ({ insiderTransactionsData }) => {
  return (
    <div className="pb-32 pt-0 bg-[#161616] px-6 md:px-10 lg:px-20 flex flex-col  items-start overflow-x-hidden">
      <TableInsiderTransactions homeData={insiderTransactionsData} rows={10} />
      <div className="flex w-full justify-center">
        <a
          className="text-center text-white/40 hover:text-lime2 transition-all duration-200 w-fit  text-sm "
          href="/investments"
        >
          See More
        </a>
      </div>
    </div>
  );
};

export default HomeInsiderTransactions;
