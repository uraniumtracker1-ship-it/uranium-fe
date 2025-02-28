import { useState, useEffect } from "react";
import Breadcrumb from "../../components/essential_components/Breadcrumb";
import EssentialSubHero from "../../components/essential_components/EssentialSubHero";
import Footer from "../../components/Footer";
import AccordionItemLeft from "../../components/essential_components/E8AccordionLeft";
import AccordionItemRight from "../../components/essential_components/E8AccordionRight";
import Loader from "../../components/Loader";
import { GLOSSARY } from "../../api/uraniumAPI";
import SEO from "../../components/SEO";

const Eeight = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGlossaryData = async () => {
      try {
        const response = await fetch(GLOSSARY);
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        if (!result || Object.keys(result).length === 0) {
          setData(null); // Handle empty data
        } else {
          setData(result);
        }
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGlossaryData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!data) {
    return (
      <div className="text-center text-gray-500 py-10">No data available</div>
    );
  }

  return (
    <div>
      <SEO
        title="Uranium Glossary | Key Terms & Definitions in the Uranium Industry"
        description="Find definitions for key uranium industry terms, including mining, enrichment, nuclear energy, radiation safety, and regulatory terminology."
        keywords="Uranium glossary, Uranium definitions, Nuclear energy terms, Uranium mining terminology, Radiation safety glossary, Uranium industry terms"
        path="/essentials/e8"
      />

      <Breadcrumb link={"/essentials/e8"} title={"Uranium Glossary"} />
      <EssentialSubHero
        heading={"Uranium Glossary"}
        subheading={
          "This glossary provides clear definitions of important terms in nuclear science and technology. It covers foundational concepts like actinides and activation products, as well as details about radiation types, such as alpha and beta particles. You'll also find explanations of reactor types, including boiling water reactors (BWRs) and breeder reactors, and essential metrics like burnup and activity. This guide is a useful resource for understanding the core principles and terminology in the field."
        }
      />

      <div className="w-full sec-1">
        <div className="px-6 md:px-20 py-10 md:py-20 mt-10">
          <div
            id="cardContainer"
            className="mt-8 flex flex-wrap justify-between gap-y-8"
          >
            {/* Left Section */}
            <div className="w-full md:w-[47%] px-5">
              <div className="max-w-2xl mx-auto space-y-4 md:pb-10 pt-4">
                <AccordionItemLeft glossaryData={data} />
              </div>
            </div>

            {/* Right Section */}
            <div className="w-full md:w-[47%] px-5">
              <div className="max-w-2xl mx-auto space-y-4 md:pb-10 pt-4">
                <AccordionItemRight glossaryData={data} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Eeight;
