import { Link } from "react-router-dom";

const ForumLeft = ({ categories }) => {
  return (
    <div className="col-span-2 mt-6 mb-5 lg:mb-28">
      <div className="overflow-hidden shadow-sm rounded-md bg-zinc-800/30 overflow-x-auto sm:overflow-auto">
        <table className="min-w-full divide-y divide-zinc-700 table container">
          <thead className="bg-lime2 text-black1">
            <tr>
              <th
                scope="col"
                className="px-6 py-5 frank text-left text-xs font-bold text-black1 uppercase tracking-wider"
              >
                Forum
              </th>
              <th
                scope="col"
                className="w-[12%] px-6 py-5 frank text-left text-xs font-bold text-black1 uppercase tracking-wider"
              >
                Last Post
              </th>
              <th
                scope="col"
                className="px-6 py-5 frank text-left text-xs font-bold text-black1 uppercase tracking-wider"
              >
                Posts
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr
                key={index}
                className="border-b border-white/10 hover:bg-[#111111]/20 transition-all duration-200"
              >
                <td className="px-6 py-6 whitespace-normal text-sm font-medium text-white/90 flex items-center md:space-x-6">
                  <img
                    src={category.categoryImage}
                    alt={category.title}
                    className="w-[4rem] h-[4rem] rounded-full lg:block hidden"
                  />
                  <div className="max-w-6xl">
                    <div className="font-medium md:font-semibold text-lg mb-1 frank hover:text-lime2 transition-all duration-200">
                      <Link to={`/forum/category/${category.id}`}>
                        {category.title}
                      </Link>
                    </div>
                    <div className="line-clamp-3 text-white/40 text-[12.5px] md:text-sm leading-[16px] md:leading-[19px]">
                      {category.description}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6 whitespace-nowrap text-sm text-white/40">
                  {category.lastPostTime}
                </td>
                <td className="px-6 py-6 whitespace-nowrap text-sm text-white/40">
                  {category.posts}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ForumLeft;
