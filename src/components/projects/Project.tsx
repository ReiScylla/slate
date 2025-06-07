import { Domain } from "./Domain";
import { ProjectData } from "./ProjectData";
import { For } from "solid-js";

export default function Project(props: { data: ProjectData }) {
  return (
    <>
      <div class="size-min rounded-xl bg-(--background-color) p-15 shadow-2xl/30">
        <div class="text-4xl">{props.data.name}</div>
        <For each={props.data.domains}>
          {(item) => <div>{item as Domain}</div>}
        </For>
        <div class="text-2xl">{props.data.description}</div>
      </div>
    </>
  );
}
