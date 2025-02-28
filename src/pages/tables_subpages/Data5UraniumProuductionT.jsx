import React from "react";
import Breadcrumb from "./Breadcrumb";
import Data5SupplyUraniumProduction from "../../components/Data5SupplyUraniumProduction";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const Data5UraniumProduction = () => {
  return (
    <div>
      <SEO
        title="Global Uranium Production | Leading Suppliers of Nuclear Fuel"
        description="Discover uranium production trends by country, showcasing key global suppliers that support nuclear energy generation through sustainable mining operations."
        keywords="Uranium production, Top uranium producers, Global uranium mining, Nuclear fuel supply, Uranium extraction, Country-wise uranium output"
        path="/table/uranium-production"
      />

      <Breadcrumb
        link="/table/uranium-production"
        tabName="Supply"
        tabhref="/data#supply"
        title="Uranium Production"
      />
      <div className=" py-28 px-2 md:px-16">
        <div className=" mt-10">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Uranium Production
            </h1>

            <p className="text-lightgray font-normal">
              This chart highlights uranium production by country, showcasing
              the leading producers that supply this critical resource for
              nuclear energy.
            </p>
          </div>
        </div>
        <div className="">
          <Data5SupplyUraniumProduction showFullTable={true} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data5UraniumProduction;
