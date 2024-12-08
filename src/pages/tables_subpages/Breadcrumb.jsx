const Breadcrumb = ({ link, tabName, tabhref, title }) => {
  return (
    <div>
      <div className="bg-white shadow-lg px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
        <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-lightgray lato tracking-[0.3px]">
          <a
            className="hover:text-green2 font-medium transition-all duration-200"
            href="/data"
          >
            Data
          </a>
          <span> &gt; </span>
          <a
            className="hover:text-green2 font-medium transition-all duration-200"
            // href="/data#demanddatabase"
            href={tabhref}
          >
            {tabName}
          </a>
          <span> &gt; </span>
          <a
            className="hover:text-green2 font-medium transition-all duration-200"
            href={link}
          >
            {title}
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Breadcrumb;
