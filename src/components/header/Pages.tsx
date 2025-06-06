
import { NavigationMenu, Orientation } from "@kobalte/core/navigation-menu";
import { useLocation } from "@solidjs/router";

export default function Pages() {

  const location = useLocation();
  const active = (path: string) =>
    path == location.pathname ? "border-(--accent-color-dark-active)" : "border-transparent hover:border-(--accent-color-dark-inactive)";
  return (
    <>
      <NavigationMenu class="flex gap-5">
        <NavigationMenu.Trigger
          class={`border-b-2 ${active("/")} mx-1.5 sm:mx-6`}
          as="a"
          href="/"
        >
          Home
        </NavigationMenu.Trigger>
        <NavigationMenu.Trigger
          class={`border-b-2 ${active("/about")} mx-1.5 sm:mx-6`}
          as="a"
          href="/about"
        >
          About
        </NavigationMenu.Trigger>
        <NavigationMenu.Trigger
          class={`border-b-2 ${active("/projects")} mx-1.5 sm:mx-6`}
          as="a"
          href="/projects"
        >
          Programming
        </NavigationMenu.Trigger>
        <NavigationMenu.Trigger
          class={`border-b-2 ${active("/photos")} mx-1.5 sm:mx-6`}
          as="a"
          href="/photos"
        >
          Photography
        </NavigationMenu.Trigger>
      </NavigationMenu>
    </>
  );
}
