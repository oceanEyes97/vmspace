import { projects } from "@/data";
import Image from "next/image";
import { PinContainer } from "./ui/3DPin";

export default function Projects() {
  return (
    <section id="projects" className="bg-richBlack py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="font-geist to-celestialBlue mb-32 bg-gradient-to-br from-white bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:text-5xl">
          Projects I&apos;ve Worked On
        </h2>

        <div className="grid grid-cols-1 items-center justify-center gap-10 lg:grid-cols-2">
          {projects.map((project) => (
            <div key={project.id} className="my-10 md:my-16 lg:my-20">
              <PinContainer
                title={`Visit ${project.title}`}
                href={project.link}
              >
                <div className="flex min-h-[24rem] min-w-[20rem] flex-col p-4 tracking-tight text-slate-100/50">
                  {/* Project Image */}
                  <div className="mb-4 flex w-full flex-1 overflow-hidden rounded-xl">
                    <Image
                      src={project.img || "/placeholder.svg"}
                      alt={project.title}
                      width={500}
                      height={500}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Project Title */}
                  <h3 className="font-geist line-clamp-2 max-w-xs pb-2 text-base font-bold text-slate-100 md:text-3xl">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <div className="font-geist-mono my-3 text-sm font-normal">
                    <span className="line-clamp-3 text-white/70">
                      {project.des}
                    </span>
                  </div>

                  {/* Technology Icons */}
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {project.iconLists.slice(0, 4).map((icon, index) => (
                        <div
                          key={index}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.2] bg-black"
                        >
                          <Image
                            src={icon || "/placeholder.svg"}
                            alt="tech icon"
                            width={16}
                            height={16}
                            className="h-4 w-4"
                          />
                        </div>
                      ))}
                      {project.iconLists.length > 4 && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.2] bg-black">
                          <span className="text-xs text-slate-400">
                            +{project.iconLists.length - 4}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* GitHub Link Indicator */}
                    <div className="flex items-center space-x-1">
                      <span className="text-celestialBlue text-xs">
                        View Project
                      </span>
                      <svg
                        className="text-celestialBlue h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </PinContainer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
