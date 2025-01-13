import { useEffect } from "react";

const TableauEmbed = () => {
  const adjustVizSize = () => {
    const divElement = document.getElementById("viz1729787797944");
    const vizElement = divElement.getElementsByTagName("object")[0];

    if (divElement && vizElement) {
      const width = divElement.offsetWidth;

      if (width > 800) {
        vizElement.style.width = "100%";
        vizElement.style.maxWidth = "1800px";
        vizElement.style.height = `${width * 0.75}px`;
        vizElement.style.maxHeight = "877px";
      } else if (width > 500) {
        vizElement.style.width = "100%";
        vizElement.style.maxWidth = "1800px";
        vizElement.style.height = `${width * 0.75}px`;
        vizElement.style.maxHeight = "877px";
      } else {
        vizElement.style.width = "100%";
        vizElement.style.height = "827px";
      }
    }
  };

  useEffect(() => {
    const divElement = document.getElementById("viz1729787797944");
    const vizElement = divElement.getElementsByTagName("object")[0];

    // Initial adjustment
    adjustVizSize();

    // Add the Tableau script
    const scriptElement = document.createElement("script");
    scriptElement.src = "https://public.tableau.com/javascripts/api/viz_v1.js";
    vizElement.parentNode.insertBefore(scriptElement, vizElement);

    // Adjust on window resize for responsiveness
    window.addEventListener("resize", adjustVizSize);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener("resize", adjustVizSize);
    };
  }, []);

  return (
    <div
      className="tableauPlaceholder"
      id="viz1729787797944"
      style={{ position: "relative" }}
    >
      <noscript>
        <a href="#">
          <img
            alt="Dashboard 2"
            src="https://public.tableau.com/static/images/59/59Q4PP5YQ/1_rss.png"
            style={{ border: "none" }}
          />
        </a>
      </noscript>
      <object className="tableauViz" style={{ display: "none" }}>
        <param name="host_url" value="https%3A%2F%2Fpublic.tableau.com%2F" />
        <param name="embed_code_version" value="3" />
        <param
          name="path"
          value="views/SmallModularReactorSMRGlobalMap/Dashboard2?:language=en-US&:embed=true&:sid=&:redirect=auth"
        />
        <param name="toolbar" value="yes" />
        <param
          name="static_image"
          value="https://public.tableau.com/static/images/59/59Q4PP5YQ/1.png"
        />
        <param name="animate_transition" value="yes" />
        <param name="display_static_image" value="yes" />
        <param name="display_spinner" value="yes" />
        <param name="display_overlay" value="yes" />
        <param name="display_count" value="yes" />
        <param name="language" value="en-US" />
      </object>
    </div>
  );
};

export default TableauEmbed;
