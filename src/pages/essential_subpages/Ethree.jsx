import Breadcrumb from "../../components/essential_components/Breadcrumb";
import EssentialSubHero from "../../components/essential_components/EssentialSubHero";
import Footer from "../../components/Footer";
import { FaShieldAlt, FaChartBar, FaGlobe, FaLeaf } from "react-icons/fa";
import SEO from "../../components/SEO";

const Ethree = () => {
  const heading = "Global Distribution Of Uranium Resources";
  const subheading = (
    <>
      <p>
        The global distribution of Uranium resources is highly uneven, with
        significant deposits concentrated in a few countries. This distribution
        plays a crucial role in determining the dynamics of the global Uranium
        market, influencing supply chains, pricing, and geopolitical relations.
      </p>
      <br />
      <p>
        Uranium resources are categorized based on their geological
        characteristics, economic viability, and the concentration of Uranium
        within the deposits. The global distribution of these resources is
        shaped by geological processes that have concentrated Uranium in certain
        regions, leading to the formation of high-grade deposits that are
        economically viable to mine.
      </p>
      <br />
      <p>
        The economic viability of Uranium deposits is determined by the grade of
        Uranium (measured in percentage of U3O8), the depth of the deposit, and
        the geological conditions that affect mining and extraction. High-grade
        deposits, such as those found in Canada's Athabasca Basin, are
        particularly valuable because they require less material to be processed
        to produce significant amounts of Uranium.
      </p>
    </>
  );

  return (
    <div>
      <SEO
        title="Global Distribution of Uranium Resources | Top Producing Countries & Geopolitical Impact"
        description="Discover the global distribution of uranium resources, major uranium-producing countries, and the geopolitical and economic implications of uranium supply worldwide."
        keywords="Global uranium resources, Uranium-producing countries, Uranium distribution, Uranium supply chain, Geopolitical uranium impact, Economic implications of uranium"
        path="/essentials/e3"
      />

      <Breadcrumb
        link={"/essentials/e3"}
        title={"Global Distribution Of Uranium Resources"}
      />
      <EssentialSubHero heading={heading} subheading={subheading} />

      {/* <!-- sec 1  --> */}
      <div className="w-full  sec-1 mt-0">
        <div className="px-6 md:px-20 py-10 md:py-20 mt-10">
          <h2 className="ml-0 flex items-center text-xl md:text-2xl frank mb-4 md:mb-9 font-semibold text-black1/90 capitalize pb-2 border-b border-date/20 ">
            {/* <i className="ri-menu-4-fill text-lime2 font-bold text-xl mr-3"></i> */}
            major uranium producing countries
          </h2>

          <div className="mt-7 grid gap-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
            {/* <!-- Card 1 - Kazakhstan --> */}
            <div className="bg-cyan-900/10 rounded-md p-6 border border-date/10 ">
              <div className="flex space-x-3">
                <div className="flex items-center justify-center mb-4">
                  {/* <!-- Icon --> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                  >
                    <rect
                      x="1"
                      y="4"
                      width="30"
                      height="24"
                      rx="4"
                      ry="4"
                      fill="#4daac1"
                    ></rect>
                    <path
                      d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                      opacity=".15"
                    ></path>
                    <circle
                      cx="16.008"
                      cy="13.938"
                      r="3.515"
                      fill="#fbec5a"
                    ></circle>
                    <path
                      id="1705926025362-471600_C"
                      d="M16.008,9.943c.209-.003,.287-.133,.287-.29,0-.209-.287-1.204-.287-1.204,0,0-.287,.995-.287,1.204,0,.157,.078,.29,.287,.29Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-2"
                      d="M20.003,13.938c.003,.209,.133,.287,.29,.287,.209,0,1.204-.287,1.204-.287,0,0-.995-.287-1.204-.287-.157,0-.29,.078-.29,.287Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-3"
                      d="M16.008,17.933c-.209,.003-.287,.133-.287,.29,0,.209,.287,1.204,.287,1.204,0,0,.287-.995,.287-1.204,0-.157-.078-.29-.287-.29Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-4"
                      d="M12.014,13.938c-.003-.209-.133-.287-.29-.287-.209,0-1.204,.287-1.204,.287,0,0,.995,.287,1.204,.287,.157,0,.29-.078,.29-.287Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-5"
                      d="M17.537,10.247c.194,.078,.317-.013,.377-.158,.08-.193,.195-1.223,.195-1.223,0,0-.646,.81-.726,1.003-.06,.145-.039,.298,.155,.378Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-6"
                      d="M19.699,15.467c-.078,.194,.013,.317,.158,.377,.193,.08,1.223,.195,1.223,.195,0,0-.81-.646-1.003-.726-.145-.06-.298-.039-.378,.155Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-7"
                      d="M14.48,17.629c-.194-.078-.317,.013-.377,.158-.08,.193-.195,1.223-.195,1.223,0,0,.646-.81,.726-1.003,.06-.145,.039-.298-.155-.378Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-8"
                      d="M12.318,12.409c.078-.194-.013-.317-.158-.377-.193-.08-1.223-.195-1.223-.195,0,0,.81,.646,1.003,.726,.145,.06,.298,.039,.378-.155Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-9"
                      d="M18.833,11.113c.15,.146,.297,.109,.408-.002,.148-.148,.648-1.055,.648-1.055,0,0-.907,.501-1.055,.648-.111,.111-.15,.26-.002,.408Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-10"
                      d="M18.833,16.763c-.146,.15-.109,.297,.002,.408,.148,.148,1.055,.648,1.055,.648,0,0-.501-.907-.648-1.055-.111-.111-.26-.15-.408-.002Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-11"
                      d="M13.184,16.763c-.15-.146-.297-.109-.408,.002-.148,.148-.648,1.055-.648,1.055,0,0,.907-.501,1.055-.648,.111-.111,.15-.26,.002-.408Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-12"
                      d="M13.184,11.113c.146-.15,.109-.297-.002-.408-.148-.148-1.055-.648-1.055-.648,0,0,.501,.907,.648,1.055,.111,.111,.26,.15,.408,.002Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-13"
                      d="M19.699,12.409c.082,.192,.233,.215,.378,.155,.193-.08,1.003-.726,1.003-.726,0,0-1.03,.115-1.223,.195-.145,.06-.238,.183-.158,.377Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-14"
                      d="M17.537,17.629c-.192,.082-.215,.233-.155,.378,.08,.193,.726,1.003,.726,1.003,0,0-.115-1.03-.195-1.223-.06-.145-.183-.238-.377-.158Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-15"
                      d="M12.318,15.467c-.082-.192-.233-.215-.378-.155-.193,.08-1.003,.726-1.003,.726,0,0,1.03-.115,1.223-.195,.145-.06,.238-.183,.158-.377Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-16"
                      d="M14.48,10.247c.192-.082,.215-.233,.155-.378-.08-.193-.726-1.003-.726-1.003,0,0,.115,1.03,.195,1.223,.06,.145,.183,.238,.377,.158Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-17"
                      d="M16.788,10.02c.206,.038,.308-.075,.338-.228,.041-.205-.047-1.237-.047-1.237,0,0-.476,.92-.517,1.125-.031,.154,.02,.3,.225,.341Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-18"
                      d="M19.927,14.717c-.038,.206,.075,.308,.228,.338,.205,.041,1.237-.047,1.237-.047,0,0-.92-.476-1.125-.517-.154-.031-.3,.02-.341,.225Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-19"
                      d="M15.229,17.856c-.206-.038-.308,.075-.338,.228-.041,.205,.047,1.237,.047,1.237,0,0,.476-.92,.517-1.125,.031-.154-.02-.3-.225-.341Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-20"
                      d="M12.09,13.159c.038-.206-.075-.308-.228-.338-.205-.041-1.237,.047-1.237,.047,0,0,.92,.476,1.125,.517,.154,.031,.3-.02,.341-.225Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-21"
                      d="M18.228,10.616c.175,.114,.313,.049,.4-.081,.116-.174,.43-1.161,.43-1.161,0,0-.792,.668-.908,.842-.087,.13-.096,.285,.078,.401Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-22"
                      d="M19.33,16.157c-.114,.175-.049,.313,.081,.4,.174,.116,1.161,.43,1.161,.43,0,0-.668-.792-.842-.908-.13-.087-.285-.096-.401,.078Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-23"
                      d="M13.789,17.259c-.175-.114-.313-.049-.4,.081-.116,.174-.43,1.161-.43,1.161,0,0,.792-.668,.908-.842,.087-.13,.096-.285-.078-.401Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-24"
                      d="M12.687,11.718c.114-.175,.049-.313-.081-.4-.174-.116-1.161-.43-1.161-.43,0,0,.668,.792,.842,.908,.13,.087,.285,.096,.401-.078Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-25"
                      d="M19.33,11.718c.118,.172,.27,.165,.401,.078,.174-.116,.842-.908,.842-.908,0,0-.987,.314-1.161,.43-.13,.087-.198,.226-.081,.4Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-26"
                      d="M18.228,17.259c-.172,.118-.165,.27-.078,.401,.116,.174,.908,.842,.908,.842,0,0-.314-.987-.43-1.161-.087-.13-.226-.198-.4-.081Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-27"
                      d="M12.687,16.157c-.118-.172-.27-.165-.401-.078-.174,.116-.842,.908-.842,.908,0,0,.987-.314,1.161-.43,.13-.087,.198-.226,.081-.4Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-28"
                      d="M13.789,10.616c.172-.118,.165-.27,.078-.401-.116-.174-.908-.842-.908-.842,0,0,.314,.987,.43,1.161,.087,.13,.226,.198,.4,.081Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-29"
                      d="M19.927,13.159c.043,.204,.187,.256,.341,.225,.205-.041,1.125-.517,1.125-.517,0,0-1.032-.088-1.237-.047-.154,.031-.269,.133-.228,.338Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-30"
                      d="M16.788,17.856c-.204,.043-.256,.187-.225,.341,.041,.205,.517,1.125,.517,1.125,0,0,.088-1.032,.047-1.237-.031-.154-.133-.269-.338-.228Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-31"
                      d="M12.09,14.717c-.043-.204-.187-.256-.341-.225-.205,.041-1.125,.517-1.125,.517,0,0,1.032,.088,1.237,.047,.154-.031,.269-.133,.228-.338Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      id="1705926025362-471600_C-32"
                      d="M15.229,10.02c.204-.043,.256-.187,.225-.341-.041-.205-.517-1.125-.517-1.125,0,0-.088,1.032-.047,1.237,.031,.154,.133,.269,.338,.228Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      d="M15.381,21.553c-.262,.013-.507,.122-.768,.141,.066,.178-.157,.336-.296,.202-.098,.031-.199,.01-.283-.047-.326,.126-.438,.672-.027,.357,.107-.068-.045,.155,.03,.106,.824-.278,1.811-.053,2.646-.147-.529-.098-1.111-.035-1.617-.133,.061-.084,.134-.159,.201-.237-.054-.009-.106-.02-.16-.033,.095-.065,.183-.139,.275-.209h0Z"
                      fill="#fbec5a"
                    ></path>
                    <path
                      d="M19.45,22.456c-.189,.114-.334-.088-.492-.148-.118,.163-.393,.721-.499,.182-.151,.127-.227,.416-.472,.377-.259-.468-.364,.332-.654,.034-.031-.147-.104-.32-.184-.086-.055,.165-.231,.287-.402,.214-.093-.076,.075-.359-.044-.339-.178,.117-.281,.409-.529,.386-.096-.108,.058-.291-.047-.411-.125,.16-.263,.394-.479,.411-.104-.084,.004-.327-.062-.362-.221,.133-.455,.369-.733,.295,.506-1.083,2.024-.344,2.918-.762,.102-.062,.349-.15,.261-.294-.078-.114,.203-.069,.23-.202,.454-.447,1.524,.043,2.172-.03,.048,.309-.295,.527-.572,.431-.132,.021-.33-.303-.291-.067-.027,.124-.008,.288-.121,.371m-5.419-.634c.903,.018,1.617-1.001,2.425-1.321,.631-.191,1.302-.168,1.936-.344,.482-.66,1.302-.896,1.988-1.276,.543-.535,1.009-1.606,1.968-1.467-.016,.269-.171,.508-.357,.694,.153-.003,.284-.1,.438-.094,.053,.276-.246,.421-.404,.593,.712,.068-.308,.378-.479,.6,.484,.095-.338,.196-.323,.398,.256,.242-.684,.209-.273,.448-.082,.124-.258,.15-.401,.138,.141,.615-.997,.841-1.476,.944,.511,.124,2.837-.423,1.76-.831,.297-.183,.671-.118,.99-.227,.008-.103-.243-.075-.336-.098-.494-.098,.712-.163,.815-.36-.186-.086-.421-.01-.62-.081,.246-.068,1.587-.465,.77-.486-.187,.033-.273-.057-.061-.134,.722-.438,2.066-1.473,.262-.802,1.482-1.119,2.217-2.57,.007-.62,1.379-1.223,1.922-3.365-.02-.741,1.057-1.83,.701-3.668-.249-.492,.117-.273,.256-1.744-.197-1.117-.529,2.79-3.132,4.783-5.896,4.945-.563,.859-1.624,1.121-2.265,1.732"
                      fill="#fbec5a"
                    ></path>
                    <path
                      d="M15.886,20.076c-.091,.166-.145,.357-.263,.505-.662-.588-1.712-.067-2.375-.651-1.256-.909-2.379-1.756-3.421-2.935-.105,.026-.057,.252-.186,.136-.07-.05-.244-.054-.26,.015,.158,.208,.316,.445,.338,.711-.108,.011-.299-.023-.352,.017,.143,.214,.326,.404,.534,.556-.1,.016-.297,.007-.335,.048,.207,.168,.428,.341,.699,.384,.055,.073-.081,.214,.034,.276,.066,.027,.286,.073,.135,.148-.252,.26,.305,.231,.354,.357-.475,.25,.258,.394,.495,.412-.105,.089-.235,.139-.344,.222,.683,.379,1.438,.647,2.197,.829-.98-.036-1.846-.517-2.743-.856,.135-.07,.291-.087,.431-.148-.291-.058-.608-.077-.864-.237,.039-.07,.188-.073,.27-.109,.474-.133-.527-.11-.633-.261,.11-.124,.458-.045,.6-.189-.79-.158-1.694-.405-.236-.398-.761-.21-2.478-1.49-.648-.776-1.235-.994-2.378-2.729-.04-.667-1.008-.899-2.122-3.554,.088-.708-1.053-1.834-.715-3.71,.249-.492-.471-3.981,.959,4.279,6.275,3.808"
                      fill="#fbec5a"
                    ></path>
                    <path
                      d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                      fill="#fff"
                      opacity=".2"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-center frank text-cyan-800">
                  Kazakhstan
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
                <li>
                  World's largest Uranium producer, contributing about 40% of
                  global production.
                </li>
                <li>Resources primarily in sandstone-hosted deposits.</li>
                <li>
                  Major operations include Inkai, South Inkai, and Central
                  Mynkuduk.
                </li>
                <li>Strategic partnerships with China and Russia.</li>
              </ul>
            </div>

            {/* <!-- Card 2 - Canada --> */}
            <div className="bg-red-900/10 rounded-md p-6 border border-date/10 ">
              <div className="flex space-x-3">
                <div className="flex items-center justify-center mb-4">
                  {/* <!-- Icon --> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                  >
                    <path fill="#fff" d="M8 4H24V28H8z"></path>
                    <path
                      d="M5,4h4V28H5c-2.208,0-4-1.792-4-4V8c0-2.208,1.792-4,4-4Z"
                      fill="#c53a28"
                    ></path>
                    <path
                      d="M27,4h4V28h-4c-2.208,0-4-1.792-4-4V8c0-2.208,1.792-4,4-4Z"
                      transform="rotate(180 27 16)"
                      fill="#c53a28"
                    ></path>
                    <path
                      d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                      opacity=".15"
                    ></path>
                    <path
                      d="M16.275,22.167l-.138-2.641c-.007-.16,.117-.296,.277-.304,.021,0,.042,0,.063,.004l2.629,.462-.355-.979c-.03-.08-.005-.17,.061-.223l2.88-2.332-.649-.303c-.091-.043-.135-.146-.104-.242l.569-1.751-1.659,.352c-.093,.019-.186-.029-.223-.116l-.321-.756-1.295,1.389c-.076,.08-.201,.083-.281,.007-.049-.047-.071-.115-.058-.182l.624-3.22-1.001,.578c-.095,.056-.217,.024-.272-.071-.002-.004-.004-.008-.006-.012l-1.016-1.995-1.016,1.995c-.049,.098-.169,.138-.267,.089-.004-.002-.008-.004-.012-.006l-1.001-.578,.624,3.22c.021,.108-.05,.212-.158,.233-.067,.013-.135-.009-.182-.058l-1.295-1.389-.321,.756c-.037,.087-.131,.136-.223,.116l-1.659-.352,.569,1.751c.031,.095-.013,.199-.104,.242l-.649,.303,2.88,2.332c.066,.054,.091,.144,.061,.223l-.355,.979,2.629-.462c.158-.027,.309,.079,.336,.237,.004,.021,.005,.042,.004,.063l-.138,2.641h.551Z"
                      fill="#c53a28"
                    ></path>
                    <path
                      d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                      fill="#fff"
                      opacity=".2"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-center frank text-red-800">
                  Canada
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
                <li>
                  Second-largest producer; known for exceptionally high-grade
                  Uranium deposits.
                </li>
                <li>Key Mines: McArthur River and Cigar Lake.</li>
                <li>Significant contributor to global Uranium supply.</li>
                <li>Export to countries with large nuclear programs.</li>
              </ul>
            </div>

            {/* <!-- Card 3 - Australia --> */}
            <div className="bg-blue-900/10 rounded-md p-6 border border-date/10">
              <div className="flex space-x-3">
                <div className="flex items-center justify-center mb-4">
                  {/* <!-- Icon --> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                  >
                    <rect
                      x="1"
                      y="4"
                      width="30"
                      height="24"
                      rx="4"
                      ry="4"
                      fill="#061b65"
                    ></rect>
                    <path
                      d="M6.5,13.774v2.226h4v-2.227l3.037,2.227h2.463v-1.241l-3.762-2.759h3.762v-4h-2.74l2.74-2.009v-1.991h-1.441l-4.059,2.977v-2.977H6.5v2.794l-3.257-2.389c-.767,.374-1.389,.983-1.786,1.738l2.532,1.858H1s0,0,0,0v4h3.763l-3.763,2.76v1.24H3.464l3.036-2.226Z"
                      fill="#fff"
                    ></path>
                    <path
                      d="M1.805,5.589l3.285,2.411h1.364L2.359,4.995c-.204,.18-.39,.377-.554,.594Z"
                      fill="#d22d32"
                    ></path>
                    <path
                      fill="#d22d32"
                      d="M1 16L6.454 12 6.454 13 2.363 16 1 16z"
                    ></path>
                    <path
                      id="1705926025352-5861297_Star7"
                      d="M6.838,18.741l.536,1.666,1.636-.62-.968,1.457,1.505,.893-1.743,.152,.24,1.733-1.205-1.268-1.205,1.268,.24-1.733-1.743-.152,1.505-.893-.968-1.457,1.636,.62,.536-1.666Z"
                      fill="#fff"
                    ></path>
                    <path
                      id="1705926025352-5861297_Star7-2"
                      d="M23.113,21.755l.291,.906,.89-.337-.527,.793,.819,.486-.948,.082,.131,.943-.656-.69-.656,.69,.131-.943-.948-.082,.819-.486-.527-.793,.89,.337,.291-.906Z"
                      fill="#fff"
                    ></path>
                    <path
                      id="1705926025352-5861297_Star7-3"
                      d="M20.166,13.127l.291,.906,.89-.337-.527,.793,.819,.486-.948,.082,.131,.943-.656-.69-.656,.69,.131-.943-.948-.082,.819-.486-.527-.793,.89,.337,.291-.906Z"
                      fill="#fff"
                    ></path>
                    <path
                      id="1705926025352-5861297_Star7-4"
                      d="M23.43,7.127l.291,.906,.89-.337-.527,.793,.819,.486-.948,.082,.131,.943-.656-.69-.656,.69,.131-.943-.948-.082,.819-.486-.527-.793,.89,.337,.291-.906Z"
                      fill="#fff"
                    ></path>
                    <path
                      id="1705926025352-5861297_Star7-5"
                      d="M28.132,10.817l.291,.906,.89-.337-.527,.793,.819,.486-.948,.082,.131,.943-.656-.69-.656,.69,.131-.943-.948-.082,.819-.486-.527-.793,.89,.337,.291-.906Z"
                      fill="#fff"
                    ></path>
                    <path
                      id="1705926025352-5861297_Star5"
                      d="M25.742,16l.23,.565,.608,.045-.466,.393,.146,.592-.518-.321-.518,.321,.146-.592-.466-.393,.608-.045,.23-.565Z"
                      fill="#fff"
                    ></path>
                    <path
                      fill="#d22d32"
                      d="M9.5 16L7.5 16 7.5 11 1 11 1 9 7.5 9 7.5 4 9.5 4 9.5 9 16 9 16 11 9.5 11 9.5 16z"
                    ></path>
                    <path
                      fill="#d22d32"
                      d="M16 15.667L11 12 11 13 15.091 16 16 16 16 15.667z"
                    ></path>
                    <path
                      fill="#d22d32"
                      d="M16 4L15.752 4 10.291 8.004 11.655 8.004 16 4.818 16 4z"
                    ></path>
                    <path
                      d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                      opacity=".15"
                    ></path>
                    <path
                      d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                      fill="#fff"
                      opacity=".2"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-center frank text-blue-800">
                  Australia
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
                <li>
                  Holds the largest known recoverable Uranium resources
                  globally.
                </li>
                <li>
                  Notable deposits include Olympic Dam, Ranger, and Beverley
                  mines.
                </li>
                <li>Reliable supplier to vast resources.</li>
                <li>
                  Prohibits domestic nuclear power use but is a major Uranium
                  exporter.
                </li>
              </ul>
            </div>

            {/* <!-- Card 4 - Namibia --> */}
            <div className="bg-green/10 rounded-md p-6 border border-date/10">
              <div className="flex space-x-3">
                <div className="flex items-center justify-center mb-4">
                  {/* <!-- Icon --> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                  >
                    <path
                      d="M2.316,26.947L29.684,5.053c-.711-.648-1.647-1.053-2.684-1.053H5c-2.209,0-4,1.791-4,4V24c0,1.172,.513,2.216,1.316,2.947Z"
                      fill="#0e2a68"
                    ></path>
                    <path
                      d="M29.684,5.053L2.316,26.947c.711,.648,1.647,1.053,2.684,1.053H27c2.209,0,4-1.791,4-4V8c0-1.172-.513-2.216-1.316-2.947Z"
                      fill="#44994d"
                    ></path>
                    <path
                      d="M27,4h-1.603L1,23.518v.482c0,2.209,1.791,4,4,4h1.603L31,8.482v-.482c0-2.209-1.791-4-4-4Z"
                      fill="#fff"
                    ></path>
                    <path
                      d="M27,4h-.002L1.074,24.739c.347,1.855,1.97,3.261,3.926,3.261h.002L30.926,7.261c-.347-1.855-1.97-3.261-3.926-3.261Z"
                      fill="#b92831"
                    ></path>
                    <circle
                      cx="7.344"
                      cy="11.086"
                      r="1.729"
                      fill="#f6ce46"
                    ></circle>
                    <path
                      d="M6.807,9.082c.171-.046,.351-.071,.537-.071s.366,.025,.537,.071l-.537-1.454-.537,1.454Z"
                      fill="#f6ce46"
                    ></path>
                    <path
                      d="M9.348,11.623l1.454-.537-1.454-.537,.99-1.192-1.528,.262,.262-1.528-1.192,.991c.885,.237,1.538,1.046,1.538,2.004,0,1.144-.931,2.075-2.075,2.075s-2.075-.931-2.075-2.075c0-.958,.653-1.767,1.538-2.004l-1.192-.991,.262,1.528-1.528-.262,.99,1.192-1.454,.537,1.454,.537-.99,1.192,1.528-.262-.262,1.528,1.192-.991,.537,1.454,.537-1.454,1.192,.991-.262-1.528,1.528,.262-.99-1.192Z"
                      fill="#f6ce46"
                    ></path>
                    <path
                      d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                      opacity=".15"
                    ></path>
                    <path
                      d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                      fill="#fff"
                      opacity=".2"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-center frank text-green2">
                  Namibia
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
                <li>
                  Leading African producer; significant Uranium resources in the
                  Erongo Region.
                </li>
                <li>Key mines include Rössing and Husab.</li>
                <li>
                  Crucial for global supply, especially for countries
                  diversifying supply chains.
                </li>
              </ul>
            </div>

            {/* <!-- Card 5 - Niger --> */}
            <div className="bg-orange-900/10 rounded-md p-6 border border-date/10">
              <div className="flex space-x-3">
                <div className="flex items-center justify-center mb-4">
                  {/* <!-- Icon --> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                  >
                    <path fill="#fff" d="M1 11H31V21H1z"></path>
                    <path
                      d="M5,4H27c2.208,0,4,1.792,4,4v4H1v-4c0-2.208,1.792-4,4-4Z"
                      fill="#d05b26"
                    ></path>
                    <path
                      d="M5,20H27c2.208,0,4,1.792,4,4v4H1v-4c0-2.208,1.792-4,4-4Z"
                      transform="rotate(180 16 24)"
                      fill="#50af3f"
                    ></path>
                    <path
                      d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                      opacity=".15"
                    ></path>
                    <path
                      d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                      fill="#fff"
                      opacity=".2"
                    ></path>
                    <circle cx="16" cy="16" r="3" fill="#d05b26"></circle>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-center frank text-orange-800">
                  Niger
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
                <li>
                  Top African producer; major Uranium deposits in the Tim Mersoi
                  Basin.
                </li>
                <li>
                  Key deposits: Primarily sandstone-hosted, supplying
                  significant Uranium for France's nuclear power industry.
                </li>
                <li>
                  Key supplier to the global market, especially for Europe.
                </li>
              </ul>
            </div>

            {/* <!-- Card 6 - Russia --> */}
            <div className="bg-purple-900/10 rounded-md p-6 border border-date/10">
              <div className="flex space-x-3">
                <div className="flex items-center justify-center mb-4">
                  {/* <!-- Icon --> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                  >
                    <path fill="#1435a1" d="M1 11H31V21H1z"></path>
                    <path
                      d="M5,4H27c2.208,0,4,1.792,4,4v4H1v-4c0-2.208,1.792-4,4-4Z"
                      fill="#fff"
                    ></path>
                    <path
                      d="M5,20H27c2.208,0,4,1.792,4,4v4H1v-4c0-2.208,1.792-4,4-4Z"
                      transform="rotate(180 16 24)"
                      fill="#c53a28"
                    ></path>
                    <path
                      d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                      opacity=".15"
                    ></path>
                    <path
                      d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                      fill="#fff"
                      opacity=".2"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-center frank text-purple-800">
                  Russia
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
                <li>
                  Significant Uranium resources with production domestically and
                  through international mining operations.
                </li>
                <li>
                  State-owned Rosatom dominates the global nuclear industry.
                </li>
                <li>
                  Strong influence in the global Uranium market, especially in
                  Eastern Europe and Asia.
                </li>
              </ul>
            </div>

            {/* <!-- Card 7 - USA --> */}
            <div className="bg-red-900/10 rounded-md p-6 border border-date/10">
              <div className="flex space-x-3">
                <div className="flex items-center justify-center mb-4">
                  {/* <!-- Icon --> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                  >
                    <rect
                      x="1"
                      y="4"
                      width="30"
                      height="24"
                      rx="4"
                      ry="4"
                      fill="#fff"
                    ></rect>
                    <path
                      d="M1.638,5.846H30.362c-.711-1.108-1.947-1.846-3.362-1.846H5c-1.414,0-2.65,.738-3.362,1.846Z"
                      fill="#a62842"
                    ></path>
                    <path
                      d="M2.03,7.692c-.008,.103-.03,.202-.03,.308v1.539H31v-1.539c0-.105-.022-.204-.03-.308H2.03Z"
                      fill="#a62842"
                    ></path>
                    <path fill="#a62842" d="M2 11.385H31V13.231H2z"></path>
                    <path
                      fill="#a62842"
                      d="M2 15.077H31V16.923000000000002H2z"
                    ></path>
                    <path fill="#a62842" d="M1 18.769H31V20.615H1z"></path>
                    <path
                      d="M1,24c0,.105,.023,.204,.031,.308H30.969c.008-.103,.031-.202,.031-.308v-1.539H1v1.539Z"
                      fill="#a62842"
                    ></path>
                    <path
                      d="M30.362,26.154H1.638c.711,1.108,1.947,1.846,3.362,1.846H27c1.414,0,2.65-.738,3.362-1.846Z"
                      fill="#a62842"
                    ></path>
                    <path
                      d="M5,4h11v12.923H1V8c0-2.208,1.792-4,4-4Z"
                      fill="#102d5e"
                    ></path>
                    <path
                      d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                      opacity=".15"
                    ></path>
                    <path
                      d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                      fill="#fff"
                      opacity=".2"
                    ></path>
                    <path
                      fill="#fff"
                      d="M4.601 7.463L5.193 7.033 4.462 7.033 4.236 6.338 4.01 7.033 3.279 7.033 3.87 7.463 3.644 8.158 4.236 7.729 4.827 8.158 4.601 7.463z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M7.58 7.463L8.172 7.033 7.441 7.033 7.215 6.338 6.989 7.033 6.258 7.033 6.849 7.463 6.623 8.158 7.215 7.729 7.806 8.158 7.58 7.463z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M10.56 7.463L11.151 7.033 10.42 7.033 10.194 6.338 9.968 7.033 9.237 7.033 9.828 7.463 9.603 8.158 10.194 7.729 10.785 8.158 10.56 7.463z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M6.066 9.283L6.658 8.854 5.927 8.854 5.701 8.158 5.475 8.854 4.744 8.854 5.335 9.283 5.109 9.979 5.701 9.549 6.292 9.979 6.066 9.283z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M9.046 9.283L9.637 8.854 8.906 8.854 8.68 8.158 8.454 8.854 7.723 8.854 8.314 9.283 8.089 9.979 8.68 9.549 9.271 9.979 9.046 9.283z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M12.025 9.283L12.616 8.854 11.885 8.854 11.659 8.158 11.433 8.854 10.702 8.854 11.294 9.283 11.068 9.979 11.659 9.549 12.251 9.979 12.025 9.283z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M6.066 12.924L6.658 12.494 5.927 12.494 5.701 11.799 5.475 12.494 4.744 12.494 5.335 12.924 5.109 13.619 5.701 13.19 6.292 13.619 6.066 12.924z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M9.046 12.924L9.637 12.494 8.906 12.494 8.68 11.799 8.454 12.494 7.723 12.494 8.314 12.924 8.089 13.619 8.68 13.19 9.271 13.619 9.046 12.924z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M12.025 12.924L12.616 12.494 11.885 12.494 11.659 11.799 11.433 12.494 10.702 12.494 11.294 12.924 11.068 13.619 11.659 13.19 12.251 13.619 12.025 12.924z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M13.539 7.463L14.13 7.033 13.399 7.033 13.173 6.338 12.947 7.033 12.216 7.033 12.808 7.463 12.582 8.158 13.173 7.729 13.765 8.158 13.539 7.463z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M4.601 11.104L5.193 10.674 4.462 10.674 4.236 9.979 4.01 10.674 3.279 10.674 3.87 11.104 3.644 11.799 4.236 11.369 4.827 11.799 4.601 11.104z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M7.58 11.104L8.172 10.674 7.441 10.674 7.215 9.979 6.989 10.674 6.258 10.674 6.849 11.104 6.623 11.799 7.215 11.369 7.806 11.799 7.58 11.104z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M10.56 11.104L11.151 10.674 10.42 10.674 10.194 9.979 9.968 10.674 9.237 10.674 9.828 11.104 9.603 11.799 10.194 11.369 10.785 11.799 10.56 11.104z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M13.539 11.104L14.13 10.674 13.399 10.674 13.173 9.979 12.947 10.674 12.216 10.674 12.808 11.104 12.582 11.799 13.173 11.369 13.765 11.799 13.539 11.104z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M4.601 14.744L5.193 14.315 4.462 14.315 4.236 13.619 4.01 14.315 3.279 14.315 3.87 14.744 3.644 15.44 4.236 15.01 4.827 15.44 4.601 14.744z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M7.58 14.744L8.172 14.315 7.441 14.315 7.215 13.619 6.989 14.315 6.258 14.315 6.849 14.744 6.623 15.44 7.215 15.01 7.806 15.44 7.58 14.744z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M10.56 14.744L11.151 14.315 10.42 14.315 10.194 13.619 9.968 14.315 9.237 14.315 9.828 14.744 9.603 15.44 10.194 15.01 10.785 15.44 10.56 14.744z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M13.539 14.744L14.13 14.315 13.399 14.315 13.173 13.619 12.947 14.315 12.216 14.315 12.808 14.744 12.582 15.44 13.173 15.01 13.765 15.44 13.539 14.744z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-center frank text-red-800">
                  USA
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
                <li>
                  Significant resources in western states like Wyoming, New
                  Mexico, and Texas.
                </li>
                <li>
                  Declining production but remains a significant global player.
                </li>
                <li>
                  Largest nuclear power industry, consuming a large portion of
                  global Uranium.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- sec 2  --> */}
      <div className="px-6 md:px-20 py-10 md:py-20 mt-10">
        <h2 className="ml-0 flex items-center text-xl md:text-2xl frank mb-4 md:mb-9 font-semibold text-black1/90 capitalize border-b border-date/20 pb-2">
          {/* <i className="ri-menu-4-fill text-lime2 font-bold text-xl mr-3"></i> */}
          major uranium producing countries
        </h2>

        <div className="mt-7 grid gap-4 lg:grid-cols-2 md:grid-cols-2 grid-cols-1">
          {/* <!-- Card 1 - Uzbekistan --> */}
          <div className="bg-blue-900/10 rounded-md p-6 border border-date/10">
            <div className="flex space-x-3">
              <div className="flex items-center justify-center mb-4">
                {/* <!-- Icon --> */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                >
                  <path fill="#fff" d="M1 11H31V21H1z"></path>
                  <path
                    d="M5,4H27c2.208,0,4,1.792,4,4v4H1v-4c0-2.208,1.792-4,4-4Z"
                    fill="#4498b3"
                  ></path>
                  <path
                    d="M5,20H27c2.208,0,4,1.792,4,4v4H1v-4c0-2.208,1.792-4,4-4Z"
                    transform="rotate(180 16 24)"
                    fill="#55b44b"
                  ></path>
                  <path fill="#be2a2c" d="M1 12H31V13H1z"></path>
                  <path fill="#be2a2c" d="M1 19H31V20H1z"></path>
                  <path
                    d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                    opacity=".15"
                  ></path>
                  <path
                    d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                    fill="#fff"
                    opacity=".2"
                  ></path>
                  <path
                    d="M7.417,6.51c-.127-.021-.257-.033-.39-.033-1.291,0-2.338,1.047-2.338,2.338s1.047,2.338,2.338,2.338c.133,0,.263-.012,.39-.033-1.105-.186-1.948-1.146-1.948-2.305s.843-2.119,1.948-2.305Z"
                    fill="#fff"
                  ></path>
                  <path
                    fill="#fff"
                    d="M9.741 10.181L9.564 9.635 9.387 10.181 8.813 10.181 9.277 10.518 9.1 11.063 9.564 10.726 10.028 11.063 9.851 10.518 10.315 10.181 9.741 10.181z"
                  ></path>
                  <path
                    fill="#fff"
                    d="M12.899 10.181L12.722 9.635 12.544 10.181 11.971 10.181 12.435 10.518 12.258 11.063 12.722 10.726 13.186 11.063 13.009 10.518 13.473 10.181 12.899 10.181z"
                  ></path>
                  <path
                    fill="#fff"
                    d="M12.722 6.477L12.544 7.023 11.971 7.023 12.435 7.36 12.258 7.905 12.722 7.568 13.186 7.905 13.009 7.36 13.473 7.023 12.899 7.023 12.722 6.477z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-center frank text-cyan-800">
                Uzbekistan
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
              <li>
                Significant sandstone-hosted Uranium deposits, similar to
                Kazakhstan
              </li>
              <li>
                Navoi Mining & Metallurgy Combinat, a state-owned enterprise,
                operates multiple Uranium mines.
              </li>
              <li>Increasing output to meet growing global demand</li>
            </ul>
          </div>

          {/* <!-- Card 2 - Brazil --> */}
          <div className="bg-green/10 rounded-md p-6 border border-date/10">
            <div className="flex space-x-3">
              <div className="flex items-center justify-center mb-4">
                {/* <!-- Icon --> */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                >
                  <rect
                    x="1"
                    y="4"
                    width="30"
                    height="24"
                    rx="4"
                    ry="4"
                    fill="#459a45"
                  ></rect>
                  <path
                    d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                    opacity=".15"
                  ></path>
                  <path
                    d="M3.472,16l12.528,8,12.528-8-12.528-8L3.472,16Z"
                    fill="#fedf00"
                  ></path>
                  <circle cx="16" cy="16" r="5" fill="#0a2172"></circle>
                  <path
                    d="M14,14.5c-.997,0-1.958,.149-2.873,.409-.078,.35-.126,.71-.127,1.083,.944-.315,1.951-.493,2.999-.493,2.524,0,4.816,.996,6.519,2.608,.152-.326,.276-.666,.356-1.026-1.844-1.604-4.245-2.583-6.875-2.583Z"
                    fill="#fff"
                  ></path>
                  <path
                    d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                    fill="#fff"
                    opacity=".2"
                  ></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-center frank text-green2">
                Brazil
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
              <li>
                Significant Uranium resources, especially in the Lagoa Real
                region of Bahia.
              </li>
              <li>
                Current Uranium production is limited but with potential for
                growth.
              </li>
              <li>
                Ongoing exploration and development could increase Brazil's role
                in the global market.
              </li>
            </ul>
          </div>

          {/* <!-- Card 3 - South Africa --> */}
          <div className="bg-red-800/5 rounded-md p-6 border border-date/10">
            <div className="flex space-x-3">
              <div className="flex items-center justify-center mb-4">
                {/* <!-- Icon --> */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                >
                  <path
                    d="M5,28H27c2.209,0,4-1.791,4-4v-8H1v8c0,2.209,1.791,4,4,4Z"
                    fill="#030a85"
                  ></path>
                  <path
                    d="M31,8c0-2.209-1.791-4-4-4H5c-2.209,0-4,1.791-4,4v9H31V8Z"
                    fill="#d04839"
                  ></path>
                  <path d="M2.271,26.911l12.729-10.911L2.271,5.089c-.778,.73-1.271,1.76-1.271,2.911V24c0,1.151,.493,2.181,1.271,2.911Z"></path>
                  <path
                    d="M5.61,4h-.61c-1.058,0-2.014,.419-2.729,1.089l12.729,10.911L2.271,26.911c.715,.671,1.671,1.089,2.729,1.089h.61l10.5-9h14.89v-6h-14.89L5.61,4Z"
                    fill="#fff"
                  ></path>
                  <path
                    d="M2.271,5.089c-.768,.72-1.254,1.733-1.267,2.866l9.386,8.045L1.005,24.045c.013,1.133,.499,2.146,1.267,2.866l12.729-10.911L2.271,5.089Z"
                    fill="#f5bd45"
                  ></path>
                  <path
                    d="M4.175,4.087c-1.419,.298-2.544,1.354-2.974,2.72l10.725,9.193L1.201,25.193c.429,1.366,1.555,2.422,2.974,2.72l11.565-9.913h15.26v-4H15.74L4.175,4.087Z"
                    fill="#33764c"
                  ></path>
                  <path
                    d="M5,28H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4ZM2,8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8Z"
                    opacity=".15"
                  ></path>
                  <path
                    d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                    fill="#fff"
                    opacity=".2"
                  ></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-center frank text-blue-800">
                South Africa
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
              <li>
                Holds the largest known recoverable Uranium resources globally.
              </li>
              <li>
                Notable deposits include Olympic Dam, Ranger, and Beverley
                mines.
              </li>
              <li>Reliable supplier to vast resources.</li>
              <li>
                Prohibits domestic nuclear power use but is a major Uranium
                exporter.
              </li>
            </ul>
          </div>

          {/* <!-- Card 4 - India -->  */}
          <div className="bg-[#865f17]/10 rounded-md p-6 border border-date/10">
            <div className="flex space-x-3">
              <div className="flex items-center justify-center mb-4">
                {/* <!-- Icon --> */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                >
                  <path fill="#fff" d="M1 11H31V21H1z"></path>
                  <path
                    d="M5,4H27c2.208,0,4,1.792,4,4v4H1v-4c0-2.208,1.792-4,4-4Z"
                    fill="#e06535"
                  ></path>
                  <path
                    d="M5,20H27c2.208,0,4,1.792,4,4v4H1v-4c0-2.208,1.792-4,4-4Z"
                    transform="rotate(180 16 24)"
                    fill="#2c6837"
                  ></path>
                  <path
                    d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z"
                    opacity=".15"
                  ></path>
                  <path
                    d="M16,12.292c-2.048,0-3.708,1.66-3.708,3.708s1.66,3.708,3.708,3.708,3.708-1.66,3.708-3.708-1.66-3.708-3.708-3.708Zm3.041,4.109c-.01,.076,.042,.145,.117,.157-.033,.186-.08,.367-.143,.54-.071-.028-.152,.006-.181,.077-.029,.071,.004,.151,.073,.182-.04,.085-.083,.167-.13,.248l-1.611-1.069-.592-.249c.013-.026,.024-.053,.034-.081l.595,.242,1.895,.383-1.833-.616-.636-.087c.006-.028,.009-.057,.011-.087l.638,.08,1.93-.12-1.93-.12-.638,.08c-.002-.03-.005-.059-.011-.087l.636-.087,1.833-.616-1.895,.383-.595,.242c-.009-.028-.021-.055-.034-.081l.592-.249,1.611-1.069c.047,.081,.09,.163,.13,.248-.07,.031-.103,.111-.073,.182,.029,.071,.11,.105,.181,.077,.063,.173,.111,.354,.143,.54-.075,.012-.127,.081-.117,.157,.01,.076,.078,.129,.154,.121,.008,.092,.013,.185,.013,.279s-.005,.187-.013,.279c-.075-.008-.144,.045-.154,.121Zm-.584-2.462c-.059,.048-.07,.134-.023,.194,.046,.06,.132,.072,.194,.028,.053,.076,.104,.155,.15,.236l-1.731,.861-.512,.388c-.016-.024-.034-.047-.054-.069l.508-.394,1.28-1.45-1.45,1.28-.394,.508c-.022-.019-.045-.038-.069-.054l.388-.512,.861-1.731c.081,.047,.16,.097,.236,.15-.045,.061-.033,.147,.028,.194,.061,.046,.147,.036,.194-.023,.071,.06,.141,.123,.207,.189,.066,.066,.129,.135,.189,.207Zm-2.177-1.133c-.008,.075,.045,.144,.121,.154,.076,.01,.145-.042,.157-.117,.186,.033,.367,.08,.54,.143-.028,.071,.006,.152,.077,.181,.071,.029,.151-.004,.182-.073,.085,.04,.167,.083,.248,.13l-1.069,1.611-.249,.592c-.026-.013-.053-.024-.081-.034l.242-.595,.383-1.895-.616,1.833-.087,.636c-.028-.006-.057-.009-.087-.011l.08-.638-.12-1.93-.12,1.93,.08,.638c-.03,.002-.059,.005-.087,.011l-.087-.636-.616-1.833,.383,1.895,.242,.595c-.028,.009-.055,.021-.081,.034l-.249-.592-1.069-1.611c.081-.047,.163-.09,.248-.13,.031,.07,.111,.103,.182,.073,.071-.029,.105-.11,.077-.181,.173-.063,.354-.111,.54-.143,.012,.075,.081,.127,.157,.117,.076-.01,.129-.078,.121-.154,.092-.008,.185-.013,.279-.013s.187,.005,.279,.013Zm-3.113,4.368c-.029-.071-.11-.105-.181-.077-.063-.173-.111-.354-.143-.54,.075-.012,.127-.081,.117-.157-.01-.076-.078-.129-.154-.121-.008-.092-.013-.185-.013-.279s.005-.187,.013-.279c.075,.008,.144-.045,.154-.121,.01-.076-.042-.145-.117-.157,.033-.186,.08-.367,.143-.54,.071,.028,.152-.006,.181-.077,.029-.071-.004-.151-.073-.182,.04-.085,.083-.167,.13-.248l1.611,1.069,.592,.249c-.013,.026-.024,.053-.034,.081l-.595-.242-1.895-.383,1.833,.616,.636,.087c-.006,.028-.009,.057-.011,.087l-.638-.08-1.93,.12,1.93,.12,.638-.08c.002,.03,.005,.059,.011,.087l-.636,.087-1.833,.616,1.895-.383,.595-.242c.009,.028,.021,.055,.034,.081l-.592,.249-1.611,1.069c-.047-.081-.09-.163-.13-.248,.07-.031,.103-.111,.073-.182Zm.772-3.63c.048,.059,.134,.07,.194,.023,.06-.046,.072-.132,.028-.194,.076-.053,.155-.104,.236-.15l.861,1.731,.388,.512c-.024,.016-.047,.034-.069,.054l-.394-.508-1.45-1.28,1.28,1.45,.508,.394c-.019,.022-.038,.045-.054,.069l-.512-.388-1.731-.861c.047-.081,.097-.16,.15-.236,.061,.045,.147,.033,.194-.028,.046-.061,.036-.147-.023-.194,.06-.071,.123-.141,.189-.207s.135-.129,.207-.189Zm-.395,4.518c.059-.048,.07-.134,.023-.194-.046-.06-.132-.072-.194-.028-.053-.076-.104-.155-.15-.236l1.731-.861,.512-.388c.016,.024,.034,.047,.054,.069l-.508,.394-1.28,1.45,1.45-1.28,.394-.508c.022,.019,.045,.038,.069,.054l-.388,.512-.861,1.731c-.081-.047-.16-.097-.236-.15,.045-.061,.033-.147-.028-.194-.061-.046-.147-.036-.194,.023-.071-.06-.141-.123-.207-.189-.066-.066-.129-.135-.189-.207Zm2.177,1.133c.008-.075-.045-.144-.121-.154-.076-.01-.145,.042-.157,.117-.186-.033-.367-.08-.54-.143,.028-.071-.006-.152-.077-.181-.071-.029-.151,.004-.182,.073-.085-.04-.167-.083-.248-.13l1.069-1.611,.249-.592c.026,.013,.053,.024,.081,.034l-.242,.595-.383,1.895,.616-1.833,.087-.636c.028,.006,.057,.009,.087,.011l-.08,.638,.12,1.93,.12-1.93-.08-.638c.03-.002,.059-.005,.087-.011l.087,.636,.616,1.833-.383-1.895-.242-.595c.028-.009,.055-.021,.081-.034l.249,.592,1.069,1.611c-.081,.047-.163,.09-.248,.13-.031-.07-.111-.103-.182-.073-.071,.029-.105,.11-.077,.181-.173,.063-.354,.111-.54,.143-.012-.075-.081-.127-.157-.117-.076,.01-.129,.078-.121,.154-.092,.008-.185,.013-.279,.013s-.187-.005-.279-.013Zm2.341-.738c-.048-.059-.134-.07-.194-.023-.06,.046-.072,.132-.028,.194-.076,.053-.155,.104-.236,.15l-.861-1.731-.388-.512c.024-.016,.047-.034,.069-.054l.394,.508,1.45,1.28-1.28-1.45-.508-.394c.019-.022,.038-.045,.054-.069l.512,.388,1.731,.861c-.047,.081-.097,.16-.15,.236-.061-.045-.147-.033-.194,.028-.046,.061-.036,.147,.023,.194-.06,.071-.123,.141-.189,.207s-.135,.129-.207,.189Z"
                    fill="#2c2c6b"
                  ></path>
                  <path
                    d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z"
                    fill="#fff"
                    opacity=".2"
                  ></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-center frank text-orange-800">
                India
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-lightgray list-disc ml-14">
              <li>
                Modest Resources: Relatively modest Uranium resources, including
                the Jaduguda mines in Jharkhand.
              </li>
              <li>
                Nuclear Expansion: Investing heavily in expanding nuclear power
                capacity
              </li>
              <li>
                Growing Demand: Increasing nuclear fuel demand may drive future
                domestic production and exploration.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* <!-- sec 3  --> */}
      <div className="w-full bg-green/5">
        <div className="px-6 md:px-20 py-10 md:py-24 mt-10">
          <h2 className="ml-0 flex items-center text-[1rem] md:text-[1.4rem] frank mb-4 md:mb-2 font-semibold text-black1/90 capitalize">
            {/* <i className="ri-menu-4-fill text-lime2 font-bold text-xl mr-3"></i> */}
            Geopolitical and economic implications of uranium distribution
          </h2>

          <p className="lato text-lightgray mt- ml-1">
            The global distribution of Uranium resources has significant
            geopolitical and economic implications, influencing international
            relations, trade policies, and market dynamics.
          </p>

          <div className=" mx-auto mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              {/* Supply Security and Strategic Reserves Section */}
              <div className="bg-green/10 border border-date/20 rounded-md p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <FaShieldAlt className="text-green2 text-[17px]" />{" "}
                  {/* Shield icon */}
                  <h2 className="text-black1/90 frank text-xl font-semibold ml-2">
                    Supply Security and Strategic Reserves
                  </h2>
                </div>
                <p className="text-lightgray leading-relaxed text-[16px] ml-7">
                  Countries with large nuclear programs secure Uranium through
                  long-term contracts, strategic reserves, and foreign
                  investments. Those lacking domestic resources rely heavily on
                  imports, making them vulnerable to supply disruptions and
                  price fluctuations.
                </p>
              </div>

              {/* Market Dynamics and Pricing Section */}
              <div className="bg-green/10 border border-date/20 rounded-md p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <FaChartBar className="text-green2 text-[17px]" />{" "}
                  {/* Chart icon */}
                  <h2 className="text-black1/90 frank text-xl font-semibold ml-2">
                    Market Dynamics and Pricing
                  </h2>
                </div>
                <p className="text-lightgray leading-relaxed text-[16px] ml-7">
                  The concentration of Uranium production in a few countries,
                  like Kazakhstan, Canada, and Australia, enables them to
                  influence global prices through production levels and export
                  policies. This creates a complex and volatile market shaped by
                  supply, demand, and geopolitical factors.
                </p>
              </div>

              <div className="bg-green/10 border border-date/20 rounded-md p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <FaGlobe className="text-green2 text-[17px]" />{" "}
                  {/* Replace Font Awesome globe icon with React Icons */}
                  <h2 className="text-black1/90 frank text-xl font-semibold ml-2">
                    Geopolitical Tensions and Resource Competition
                  </h2>
                </div>
                <p className="text-lightgray leading-relaxed text-[16px] ml-7">
                  Competition for Uranium resources can heighten geopolitical
                  tensions, especially in unstable regions. Strategic alliances,
                  investments, and diplomacy are used to secure access, making
                  Uranium distribution key in international relations.
                </p>
              </div>

              <div className="bg-green/10 border border-date/20 rounded-md p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <FaLeaf className="text-green2 text-[17px]" />{" "}
                  {/* Replace Font Awesome with React Icons */}
                  <h2 className="text-black1/90 frank text-xl font-semibold ml-2">
                    Environmental and Regulatory Considerations
                  </h2>
                </div>
                <p className="text-lightgray leading-relaxed text-[16px] ml-7">
                  The environmental impact of Uranium mining and waste
                  management is a major concern. Countries like Canada and
                  Australia use advanced practices to minimize their footprint,
                  with strict regulations affecting production costs and global
                  competitiveness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Ethree;
