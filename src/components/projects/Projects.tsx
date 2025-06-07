import Project from "~/components/projects/Project";
import { ProjectData } from "./ProjectData";
import { Domain } from "./Domain";
import projectList from "./ProjectList.json";
import { For } from "solid-js";

export default function Projects() {
  return (
    <>
      <div class="bg-(--background-color-alternate) p-15">
        <p class="text-6xl font-bold">Projects</p>
        <div class="grid grid-flow-row auto-rows-max grid-cols-4 gap-20 p-15">
          <For each={projectList}>{(item) => <Project data={item} />}</For>
        </div>
      </div>
    </>
  );
}
