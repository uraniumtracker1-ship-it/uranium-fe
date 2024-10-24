import { useEffect } from "react";

const Data6SMRMap = () => {
  useEffect(() => {
    // This effect listens for messages from the iframe and adjusts its height
    const handleIframeHeight = (event) => {
      if (event.data["datawrapper-height"]) {
        const iframes = document.querySelectorAll("iframe");
        for (const key in event.data["datawrapper-height"]) {
          for (let i = 0; i < iframes.length; i++) {
            if (iframes[i].contentWindow === event.source) {
              iframes[i].style.height = `${event.data["datawrapper-height"][key]}px`;
            }
          }
        }
      }
    };

    window.addEventListener("message", handleIframeHeight);

    // Cleanup the event listener when the component is unmounted
    return () => {
      window.removeEventListener("message", handleIframeHeight);
    };
  }, []);

  return (
    <div className="w-full h-[500px] md:w-[80%] md:h-[520px] mx-auto relative">
      <iframe
        title="Datawrapper Map"
        aria-label="Map"
        id="datawrapper-chart-7uO3W"
        src="https://datawrapper.dwcdn.net/7uO3W/1/"
        scrolling="no"
        frameBorder="0"
        style={{ width: "100%", border: "none" }}
        height="400"
        data-external="1"
      ></iframe>
    </div>
  );
};

export default Data6SMRMap;
