import { Separator } from "@kobalte/core/separator";

export default function Hero() {
  return (
    <>
      <div class="bg-[url(/images/background.jpg)] bg-cover bg-fixed inset-ring-30 inset-ring-black/40">
        <div class="flex h-dvh w-full justify-center-safe gap-20 text-(--font-color-accent) backdrop-blur-lg backdrop-brightness-70">
          <div class="flex-col self-center text-center font-[Tinos]">
            <p class="text-7xl text-[150px]">Rei Weeks</p>
            <Separator class="separator m-auto w-4/5" />
            <p class="text-2xl">
              Computer Engineer, Maker,
              <br />
              Photographer, Dancer
            </p>
          </div>

          <div class="h-13/20 self-center border-x-1"></div>

          <div class="self-center text-center">
            <p class="font-[Fleur_De_Leah] text-[250px]">Welcome</p>
          </div>
        </div>
      </div>
    </>
  );
}
