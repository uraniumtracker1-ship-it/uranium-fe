import React from "react";
import { uraniumProjects } from "../uranium_projects"; // Adjust the path accordingly

const UraniumProjectsTable = () => {
  const projects = uraniumProjects.projects;

  return (
    <div className="overflow-x-auto bg- py-10 w-full px-1 md:px-20">
      {/* Heading */}
      <h1 className="font-semibold frank text-white text-start text-[16px] md:text-[24px] mt- py-1 w-fit">
        Uranium Project
      </h1>

      <div className="overflow-x-auto bg-zinc-800/2 border border-[#373535] p-6 rounded-lg  mt-7">
        <table className=" border-collapse text-start border-b border-white/5">
          <thead>
            <tr className="">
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
              <th className="text-start border-b border-white/5 px-4 py-2 uppercase text-[13px]">
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, index) => (
              <tr
                key={index}
                className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
              >
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project.company}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project.project}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project.type}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project.jurisdiction}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project["LOM production in Mlbs"]}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project["annual production"]}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project["AISC (LOM)"]}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project["LOM (years)"]}
                </td>
                <td className="text-start border-b border-white/5 px-4 py-2 text-[14px] text-white/40 font-light">
                  {project.notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UraniumProjectsTable;
