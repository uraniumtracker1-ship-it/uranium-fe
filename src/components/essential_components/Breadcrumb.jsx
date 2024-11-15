const Breadcrumb = ({ link, title }) => {
  return (
    <div>
      <div class="bg-white shadow-lg px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
        <ul class="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-lightgray lato tracking-[0.3px]">
          <a
            class="hover:text-green2 font-medium transition-all duration-200"
            href="/essentials"
          >
            Uranium Essentials
          </a>
          <span> &gt; </span>
          <a
            class="hover:text-green2 font-medium transition-all duration-200"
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
