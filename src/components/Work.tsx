import { projects } from "@/content/site";
import { SectionHead } from "./ui";
import { WorkList } from "./WorkList";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="flex flex-col gap-10 md:gap-14">
      <div className="px-5 md:px-10">
        <SectionHead num="02" id="work" title="Selected work" meta={`${projects.length} projects`} />
      </div>
      <WorkList />
    </section>
  );
}
