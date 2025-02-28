import Breadcrumb from "../../components/essential_components/Breadcrumb";
import E9Books from "../../components/essential_components/E9Books";
import E9FeaturedBooks from "../../components/essential_components/E9FeaturedBooks";
import E9Publications from "../../components/essential_components/E9Publications";
import EssentialSubHero from "../../components/essential_components/EssentialSubHero";
import SEO from "../../components/SEO";

const Enine = () => {
  return (
    <div>
      <SEO
        title="Uranium Reading List | Featured Books, Publications & Textbooks"
        description="Discover essential books, publications, and textbooks on uranium, covering mining, processing, nuclear energy, and environmental impact."
        keywords="Uranium books, Uranium reading list, Nuclear energy textbooks, Uranium publications, Best books on uranium, Uranium industry research"
        path="/essentials/e9"
      />

      <Breadcrumb link={"/essentials/e9"} title={"Reading List"} />
      <EssentialSubHero
        heading={"Reading List"}
        subheading={
          "Explore an extensive collection of books, textbooks, and publications dedicated to uranium. Dive into comprehensive knowledge on its history, properties, applications, and the science that drives innovation in the field."
        }
      />

      <div className="px-3 md:px-20 py-20 flex flex-col space-y-14">
        <E9FeaturedBooks />
        <E9Books />
        <E9Publications />
      </div>
    </div>
  );
};

export default Enine;
