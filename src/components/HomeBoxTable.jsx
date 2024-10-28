import React from "react";

const HomeBoxTable = () => {
  return (
    <div className="w-full lg:w-[31%] text-white p-1 ">
      <div className="bg-zinc-900/60 p-5 rounded-xl mb-2">
        {/* Title */}
        <h2 className="text-start font-semibold mb-2 frank">
          U308 Forward Curve
        </h2>

        {/* U308 Table */}
        <table className="w-full mb-4">
          <thead>
            <tr className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start">
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Month</th> */}
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Price 1</th> */}
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Price 2</th> */}
            </tr>
          </thead>
          <tbody>
            {[
              ["Oct 2024;", "$83.00", "$84.00"],
              ["Nov 2024;", "$83.00", "$84.00"],
              ["Dec 2024;", "$83.00", "$84.50"],
              ["Jan 2025;", "$83.75", "$85.00"],
              ["Feb 2025;", "$84.00", "$86.50"],
              ["Mar 2025;", "$84.25", "$86.75"],
            ].map(([month, first, second], index) => (
              <tr
                key={index}
                className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
              >
                <td className="pl-[2px] px- py-2 text-left text-white/60">{month}</td>
                <td className="pl-[2px] px- py-2 text-left text-white/60">{first}</td>
                <td className="pl-[2px] px- py-2 text-left text-white/60">{second}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* UF6 Section */}
      <div className="bg-zinc-900/60 p-5 rounded-xl mb-2">
        <h3 className="text-start font-semibold mb-2 frank">UF6</h3>
        <table className="w-full mb-4">
          <thead>
            <tr className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start">
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Period</th> */}
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Price 1</th> */}
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Price 2</th> */}
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start">
              <td className="pl-[2px] px- py-2 text-left text-white/60">Q4 2024;</td>
              <td className="pl-[2px] px- py-2 text-left text-white/60">$289.00</td>
              <td className="pl-[2px] px- py-2 text-left text-white/60">$296.25</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Conversion Section */}
      <div className="bg-zinc-900/60 p-5 rounded-xl mb-2">
        <h3 className="text-start font-semibold mb-2 frank">Conversion</h3>
        <table className="w-full mb-4">
          <thead>
            <tr className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start">
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Period</th> */}
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Price 1</th> */}
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Price 2</th> */}
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start">
              <td className="pl-[2px] px- py-2 text-left text-white/60">Q4 2024;</td>
              <td className="pl-[2px] px- py-2 text-left text-white/60">$72.00</td>
              <td className="pl-[2px] px- py-2 text-left text-white/60">$76.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SWU Section */}
      <div className="bg-zinc-900/60 p-5 rounded-xl mb-2">
        <h3 className="text-start font-semibold mb-2 frank">SWU</h3>
        <table className="w-full mb-4">
          <thead>
            <tr className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start">
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Period</th> */}
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Price 1</th> */}
              {/* <th className="pl-[2px] px- py-2 text-left text-white/60">Price 2</th> */}
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start">
              <td className="pl-[2px] px- py-2 text-left text-white/60">Q1 2025;</td>
              <td className="pl-[2px] px- py-2 text-left text-white/60">$165.00</td>
              <td className="pl-[2px] px- py-2 text-left text-white/60">$175.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Source */}
      <p className="mt-4 font-light text-white/70 text-sm">
              source:{" "}
              <a
                className="text-white/50 hover:text-lime2 transition-all duration-200"
                // href="https://numerco.com/"
              >
                Uranium Markets
              </a>
            </p>
    </div>
  );
};

export default HomeBoxTable;
