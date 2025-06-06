import Pages from "~/components/header/Pages";

export default function Nav() {
  return (
    <nav class="w-full bg-(--background-accent) border-b-4 border-(--border-accent) fixed top-0 z-20">
      <div class="flex justify-between text-(--font-color-secondary)">
        <p class="p-3 mx-5 font-[Fleur_De_Leah] text-4xl text-nowrap">Rei's Home</p>
        <div class="self-center px-10"><Pages /></div>
      </div>
    </nav >
  );
}
