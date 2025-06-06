import { children, JSXElement } from "solid-js";
import "./Portal.css";

interface ParentProp {
  children: JSXElement;
}

export default function Portal(props: ParentProp) {
  const childComponents = children(() => props.children);
  return (
    <div class="place-self-center min-w-4xl bg-(--background-text) p-10 mt-35 mx-32 mb-32 rounded-xl">
      {childComponents()}
    </div>
  );

}
