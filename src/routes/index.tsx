import { Image } from "@kobalte/core/image";
import "./index.css";

export default function Home() {
  return (
    <>
      {/*  */}
      <main class="backdrop-blur-lg backdrop-brightness-70 flex h-full w-full justify-center-safe gap-20 fixed">

        <div class="text-center self-center">
          <p class="text-7xl font-[Tinos] text-[150px]">Rei Weeks</p>
          <p class="text-2xl font-[Tinos]">Computer Engineer, Maker,<br /> Photographer, Dancer</p>
        </div>

        <div class="h-7/10 border-x-2 self-center"></div>

        <div class="text-center self-center" >
          <p class="text-[250px] font-[Fleur_De_Leah]">Welcome</p>
        </div>
      </main >
    </>
  );
}
