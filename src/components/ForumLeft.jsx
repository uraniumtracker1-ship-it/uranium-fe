import { Link } from "react-router-dom";

const ForumLeft = ({ categories }) => {
  return (
    <div className="col-span-2 mt-6 mb-5 lg:mb-28">
      <div className="overflow-hidden shadow-sm rounded-md bg-green/10 overflow-x-auto sm:overflow-auto">
        <table className="min-w-full divide-y divide-green/10 table container">
          <thead className="bg-green text-white">
            <tr>
              <th
                scope="col"
                className="px-6 py-5 frank text-left text-xs font-bold text-white uppercase tracking-wider"
              >
                Forum
              </th>
              <th
                scope="col"
                className="w-[12%] px-6 py-5 frank text-left text-xs font-bold text-white uppercase tracking-wider"
              >
                Last Post
              </th>
              <th
                scope="col"
                className="px-6 py-5 frank text-left text-xs font-bold text-white uppercase tracking-wider"
              >
                Posts
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr
                key={index}
                className="border-b border-date/20 hover:bg-green/10 transition-all duration-200"
              >
                <td className="px-6 py-6 whitespace-normal text-sm font-medium text-black1/90 flex items-center md:space-x-6">
                  <img
                    src={category.categoryImage}
                    alt={category.title}
                    className="w-[4rem] h-[4rem] rounded-full lg:block hidden"
                  />
                  <div className="max-w-6xl">
                    <div className="font-medium md:font-semibold text-lg mb-1 frank hover:text-green2 transition-all duration-200">
                      {/* <Link to={`/forum/category/${category.id}`}>
                        {category.title}
                      </Link> */}

                      <Link
                        to={`/forum/category/${category.id}`}
                        state={{ title: category.title }}
                      >
                        {category.title}
                      </Link>
                    </div>
                    <div className="line-clamp-3 text-lightgray text-[12.5px] md:text-sm leading-[16px] md:leading-[19px]">
                      {category.description}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6 whitespace-nowrap text-sm text-lightgray">
                  {category.lastPostTime}
                </td>
                <td className="px-6 py-6 whitespace-nowrap text-sm text-lightgray">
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
