import { Domain } from "./Domain";
import { ProjectData } from "./ProjectData";
import { For } from "solid-js";
import { Link } from "@kobalte/core/link";
import { Separator } from "@kobalte/core/separator";
import Icon from "~/components/Icon";

function getDomainIcon(input: string): string {
  return Domain[input as keyof typeof Domain];
}

export default function Project(props: { data: ProjectData }) {
  return (
    <>
      <div class="size-min w-4xl rounded-xl bg-(--background-color) p-15 shadow-2xl/30 delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115">
        <div class="text-center text-4xl uppercase">{props.data.name}</div>
        <Separator class="mx-5 my-3" />

        <div class="text-center">
          <For each={props.data.domains}>
            {(item) => <Icon symbol={getDomainIcon(item)} label={item} />}
          </For>
        </div>

        <div class="w-xs p-5 text-2xl">{props.data.description}</div>

        <Link class="" href={props.data.link} target="_blank">
          See more...
        </Link>
      </div>
    </>
  );
}
