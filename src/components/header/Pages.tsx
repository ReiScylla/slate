import { NavigationMenu, Orientation } from "@kobalte/core/navigation-menu";
import { useLocation } from "@solidjs/router";

export default function Pages() {
  return (
    <>
      <NavigationMenu class="flex gap-5">
        <NavigationMenu.Trigger class="mx-1.5 sm:mx-6" as="a" href="#">
          Home
        </NavigationMenu.Trigger>
        <NavigationMenu.Trigger class="mx-1.5 sm:mx-6" as="a" href="#about">
          About
        </NavigationMenu.Trigger>
        <NavigationMenu.Trigger class="mx-1.5 sm:mx-6" as="a" href="#projects">
          Projects
        </NavigationMenu.Trigger>
        <NavigationMenu.Trigger class="mx-1.5 sm:mx-6" as="a" href="#contact">
          Contact
        </NavigationMenu.Trigger>
      </NavigationMenu>
    </>
  );
}
