import React from "react";
import Breadcrumb from "./Breadcrumb";
import Data5SupplyNuclearGenerationCountry from "../../components/Data5SupplyNuclearGenerationCountry";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const Data3NuclearGenByCountryT = () => {
  return (
    <div>
      <SEO
        title="Nuclear Power Generation by Country | Global Energy Trends"
        description="Explore nuclear energy generation across different countries, highlighting top producers like the U.S. and France and their role in meeting electricity demands."
        keywords="Nuclear generation by country, Global nuclear power, Leading nuclear energy producers, Nuclear electricity output, Country-wise nuclear capacity"
        path="/table/nuclear-gen-country"
      />

      <Breadcrumb
        link="/table/nuclear-gen-country"
        tabName="Supply"
        tabhref="/data#supply"
        title="Nuclear Generation By Country"
      />
      <div className="py-16 mt-5 px-2 md:px-20">
        <div className=" mt-10">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Nuclear Generation by Country
            </h1>

            <p className="text-lightgray font-normal">
              This chart highlights the contribution of nuclear energy to
              electricity generation across various countries. It showcases the
              global diversity in nuclear power adoption, with nations like
              France leading in the percentage of electricity generated from
              nuclear (approximately 70%), while others such as the United
              States dominate in total nuclear output. The data reflects each
              country's energy strategy, balancing nuclear with other energy
              sources to meet growing demand and climate goals.
            </p>
          </div>
        </div>
        <div className="">
          <Data5SupplyNuclearGenerationCountry showFullTable={true} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data3NuclearGenByCountryT;
