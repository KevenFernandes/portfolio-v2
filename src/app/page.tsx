import { getData } from "../lib/getData";

export default async function Home() {
  const { about } = await getData();

  return (
    <section className="flex flex-col gap-10">
      <div>
        <h2 className="text-xl pb-4">
          Sobre <span className="text-indigo-500">#</span>
        </h2>
        {/* Melhorar texto */}
        <p className="text-justify">{about.description}</p>
      </div>
      <div>
        <h2 className="text-xl pb-4">
          Skills <span className="text-indigo-500">#</span>
        </h2>
        <div className="flex gap-2 flex-wrap">
          {about.skills.map((skill, idx) => {
            return (
              <div
                key={idx}
                className="px-2 border border-white rounded-lg cursor-pointer hover:bg-indigo-600 hover:text-black transition-all"
              >
                <span className="text-sm">{skill}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <h2 className="text-xl pb-4">
          Educação <span className="text-indigo-500">#</span>
        </h2>
        <div className="flex flex-col gap-4">
          {about.educations.map((educ, idx) => {
            return (
              <div key={idx}>
                <div className="flex items-center gap-2">
                  <h3>{educ.name}</h3>
                  <div className="h-px flex-1 bg-white/30"></div>
                  <span>{educ.data}</span>
                </div>
                <div className="text-sm text-white/60 flex items-center justify-between">
                  <p>{educ.institution}</p>
                  <p className="text-indigo-500">certificado</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
