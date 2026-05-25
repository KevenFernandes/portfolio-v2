import { getData } from "@/src/lib/getData";
import Image from "next/image";

export default async function ExperienciesPage() {
  const { experiencies } = await getData();

  return (
    <section>
      <div>
        {experiencies.map((exp, idx) => {
          return (
            <div key={idx} className="flex flex-col gap-4">
              <div className="flex gap-2">
                <div className="w-15 h-15 rounded-sm overflow-hidden p-1 flex items-center justify-center bg-indigo-500">
                  <Image
                    src={exp.path_img}
                    alt="logo do site"
                    width={400}
                    height={400}
                  />
                </div>
                <div className="flex justify-between w-full">
                  <div className="">
                    <div className="flex gap-2 items-center">
                      <h2 className="text-lg font-semibold">{exp.company}</h2>
                      <span className="text-xs flex bg-indigo-500 text-black px-2 rounded-lg">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-white/60">{exp.position}</p>
                  </div>
                  <span>{exp.perioed}</span>
                </div>
              </div>
              <ul className="list-disc pl-6 flex flex-col gap-1">
                {exp.responsibility.map((res, idx) => {
                  return <li key={idx}>{res}</li>;
                })}
              </ul>
              <div className="flex gap-2 items-baseline">
                <span>Skills:</span>
                <div className="flex gap-2 items-center flex-wrap">
                  {exp.skills.map((skill, idx) => {
                    return (
                      <span
                        key={idx}
                        className="px-2 py-px border border-white rounded-sm text-xs text-white/60"
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
