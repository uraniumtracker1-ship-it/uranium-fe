import React from "react";
import { uraniumProjects } from "../uranium_projects"; // Adjust the path accordingly

const UraniumProjectsTable = () => {
  const projects = uraniumProjects.projects;

  // Extract all unique production years from all projects
  const allProductionYears = Array.from(
    new Set(
      projects.map((project) => Object.keys(project.production || {})).flat()
    )
  );

  return (
    <div className="overflow-x-auto py-10 w-full px-1 md:px-20">
      {/* Heading */}
      <h1 className="font-semibold frank text-white text-start text-[16px] md:text-[24px] mt- py-1 w-fit">
        Uranium Project
      </h1>

      <div className="overflow-x-auto bg-zinc-800/2 border border-[#373535] p-6 rounded-lg mt-7">
        <table className="min-w-full border-collapse text-start border-b border-white/5">
          <thead className="bg-bg  border-b border-white/10">
            <tr>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                Company
              </th>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                Project
              </th>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                Type
              </th>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                Jurisdiction
              </th>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                LOM Production (Mlbs)
              </th>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                Annual Production
              </th>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                AISC (LOM)
              </th>
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                LOM (years)
              </th>

              {/* Dynamically render production years in the header */}
              {allProductionYears.map((year) => (
                <th
                  key={year}
                  className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]"
                >
                  {year}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-bg text-white/60 font-light">
            {projects.map((project, index) => (
              <tr
                key={index}
                className="hover:bg-zinc-800/30 border-b border-white/10 text-[13px]"
              >
                <td className="px-4 py-[15px] whitespace-nowrap">
                  {project.company}
                </td>
                <td className="px-4 py-[15px] whitespace-nowrap">
                  {project.project}
                </td>
                <td className="px-4 py-[15px] whitespace-nowrap">
                  {project.type}
                </td>
                <td className="px-4 py-[15px]  whitespace-nowrap">
                  {project.jurisdiction}
                </td>
                <td className="px-4 py-[15px] whitespace-nowrap">
                  {project["LOM production in Mlbs"]}
                </td>
                <td className="px-4 py-[15px] whitespace-nowrap">
                  {project["annual production"]}
                </td>
                <td className="px-4 py-[15px] whitespace-nowrap">
                  {project["AISC (LOM)"]}
                </td>
                <td className="px-4 py-[15px] whitespace-nowrap">
                  {project["LOM (years)"]}
                </td>

                {/* Render production values for each year */}
                {allProductionYears.map((year) => (
                  <td key={year} className="px-4 py-[15px] whitespace-nowrap">
                    {project.production && project.production[year]
                      ? `${project.production[year]} Mlbs`
                      : "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UraniumProjectsTable;
