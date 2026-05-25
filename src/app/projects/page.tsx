import { getData } from "@/src/lib/getData";
import { GithubIcon } from "lucide-react";

export default async function ProjectsPage() {
  const { projects } = await getData();

  console.log(projects);

  return (
    <section>
      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map((proj, idx) => {
          return (
            <div
              key={idx}
              className="p-3 border border-white/60 rounded-lg flex flex-col gap-2 justify-between"
            >
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-lg">{proj.name}</h2>
                <a
                  href={proj.link}
                  className="w-6 h-6 flex items-center justify-center bg-indigo-500 p-1 rounded-sm hover:text-black transition-all"
                >
                  <GithubIcon />
                </a>
              </div>
              <p className="text-white/60 text-sm">{proj.description}</p>
              <div className="flex gap-2 items-center">
                {proj.tools.map((tool, idx) => {
                  return (
                    <span
                      key={idx}
                      className="text-xs border border-white/60 px-1 rounded-sm"
                    >
                      {tool}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
