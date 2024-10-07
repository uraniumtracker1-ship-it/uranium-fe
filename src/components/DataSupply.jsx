import Data5SupplyAvailabilityOfUranium from "./Data5SupplyAvailabilityOfUranium";
import Data5SupplyUraniumProduction from "./Data5SupplyUraniumProduction";

const DataSupply = () => {
  return (
    <div id="supply" className="border-b border-white/10 pb-20 pt-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-2 lg:mb-3 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Supply
      </h2>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-3 md:mb-12">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
        reiciendis iste est, ad quia, soluta blanditiis fugiat veritatis nam
        nisi, ullam quaerat accusamus deserunt sed laudantium voluptatem
        incidunt. Similique, repellendus! Lorem ipsum dolor sit amet consectetur
        adipisicing elit. Sequi ea aspernatur quo, modi sint repudiandae autem
        labore perspiciatis. Asperiores eum nihil sint possimus reiciendis
        officiis quos sit. Exercitationem, autem cupiditate! Lorem ipsum dolor
        sit amet consectetur, adipisicing elit. Quaerat, deserunt ab qui beatae,
        a porro iusto perspiciatis architecto illo iure facilis impedit
        assumenda eius et provident natus, placeat voluptate odio.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7">
        <Data5SupplyAvailabilityOfUranium />
        <Data5SupplyUraniumProduction/>
      </div>
    </div>
  );
};

export default DataSupply;
