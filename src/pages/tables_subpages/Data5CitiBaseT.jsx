import React from "react";
import Breadcrumb from "./Breadcrumb";
import CitiBaseTable from "../../components/CitiBaseTable";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const Data3NuclearGenByCountryT = () => {
  return (
    <div>
      <SEO
        title="Uranium Supply and Demand Model | Citibank Market Insights"
        description="Analyze Citibank's Uranium Supply/Demand Model, providing valuable insights into the balance between global uranium production and consumption trends in the nuclear energy sector."
        keywords="Uranium supply demand, Citibank uranium model, Nuclear fuel market trends, Global uranium demand, Uranium production analysis, Market insights"
        path="/table/citi-base-table"
      />

      <Breadcrumb
        link="/table/citi-base-table"
        tabName="Supply"
        tabhref="/data#supply"
        title="Uranium Supply/Demand Model by Citibank"
      />
      <div className="py-28 px-2 md:px-16">
        <div className=" mt-10">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Uranium Supply/Demand Model by Citibank
            </h1>

            <p className="text-lightgray font-normal">
              This chart presents Citibank's Uranium Supply/Demand Model,
              providing insights into the balance between global uranium
              production and consumption trends.
            </p>
          </div>
        </div>
        <div className="">
          <CitiBaseTable showFullTable={true} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data3NuclearGenByCountryT;
