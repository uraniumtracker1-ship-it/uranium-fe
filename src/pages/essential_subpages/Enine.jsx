import Breadcrumb from "../../components/essential_components/Breadcrumb";
import EssentialSubHero from "../../components/essential_components/EssentialSubHero";

const Enine = () => {
  return (
    <div>
      <Breadcrumb link={"/essentials/e9"} title={"Reading List"} />
      <EssentialSubHero
        heading={"Reading List"}
        subheading={
          "Explore an extensive collection of books, textbooks, and publications dedicated to uranium. Dive into comprehensive knowledge on its history, properties, applications, and the science that drives innovation in the field."
        }
      />
    </div>
  );
};

export default Enine;
