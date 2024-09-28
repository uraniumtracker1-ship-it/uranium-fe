import { useState } from "react";

const NewsVideoFilter = ({ onApplyFilters }) => {
  const [filters, setFilters] = useState({
    all: false,
    featured: false,
    company: false,
    podcasts: false,
    education: false,
  });

  const handleFilterChange = (e) => {
    const { name, checked } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: checked,
    }));
  };

  const applyFilters = () => {
    onApplyFilters(filters);
  };

  return (
    <div className="hidden md:block sidenav sidenav-animation rounded-md h-fit z-10 w-[20%] bg-zinc-800/30 fixed top-[5.4rem] bottom-0 overflow-y-auto mt-5 p-4">
      <h1>Filter By Categories</h1>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-[4px]">
        {/* 0 All */}
        <div className="flex gap-x-[6px] items-center text-white/50">
          <input
            type="checkbox"
            name="all"
            id="all"
            className="mt-[1px]"
            checked={filters.all}
            onChange={handleFilterChange}
          />
          <label
            className="text-[15px] font-normal text-white/35"
            htmlFor="all"
          >
            All
          </label>
        </div>

        {/* 1 Featured */}
        <div className="flex gap-x-[6px] items-center text-white/50">
          <input
            type="checkbox"
            name="featured"
            id="featured"
            className="mt-[1px]"
            checked={filters.featured}
            onChange={handleFilterChange}
          />
          <label
            className="text-[15px] font-normal text-white/35"
            htmlFor="featured"
          >
            Featured
          </label>
        </div>

        {/* 2 Company */}
        <div className="flex gap-x-[6px] items-center text-white/50">
          <input
            type="checkbox"
            name="company"
            id="company"
            className="mt-[1px]"
            checked={filters.company}
            onChange={handleFilterChange}
          />
          <label
            className="text-[15px] font-normal text-white/35"
            htmlFor="company"
          >
            Uranium Company Videos
          </label>
        </div>

        {/* 3 Podcasts */}
        <div className="flex gap-x-[6px] items-center text-white/50">
          <input
            type="checkbox"
            name="podcasts"
            id="podcasts"
            className="mt-[1px]"
            checked={filters.podcasts}
            onChange={handleFilterChange}
          />
          <label
            className="text-[15px] font-normal text-white/35"
            htmlFor="podcasts"
          >
            Podcasts
          </label>
        </div>

        {/* 4 Education */}
        <div className="flex gap-x-[6px] items-center text-white/50">
          <input
            type="checkbox"
            name="education"
            id="education"
            className="mt-[1px]"
            checked={filters.education}
            onChange={handleFilterChange}
          />
          <label
            className="text-[15px] font-normal text-white/35"
            htmlFor="education"
          >
            Education
          </label>
        </div>
      </div>

      <button
        className="mt-5 bg-lime2 px-4 py-1 text-sm font-medium text-black1"
        onClick={applyFilters}
      >
        Apply
      </button>
    </div>
  );
};

export default NewsVideoFilter;
