import Project from "~/components/projects/Project";
import projectList from "./ProjectList.json";
import { For, createResource } from "solid-js";
import { onMount } from "solid-js";

export default function Projects() {
  return (
    <>
      <div class="bg-(--background-color-alternate) p-10">
        <p class="text-6xl font-bold">Projects</p>
        <div class="m-20 rounded-2xl bg-[url(/images/background.jpg)] bg-cover bg-fixed">
          <div class="background-fade flex gap-20 overflow-x-auto rounded-2xl p-20 shadow-xl/20">
            <For each={projectList}>{(item) => <Project data={item} />}</For>
          </div>
        </div>
      </div>
    </>
  );
}
