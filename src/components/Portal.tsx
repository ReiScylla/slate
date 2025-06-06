import { children, JSXElement } from "solid-js";
import "./Portal.css";

interface ParentProp {
  children: JSXElement;
}

export default function Portal(props: ParentProp) {
  const childComponents = children(() => props.children);
  return (
    <div class="w-3/4 place-self-center bg-(--background-text) px-10 pt-20 pb-10">
      {childComponents()}
    </div>
  );

}
