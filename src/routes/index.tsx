import "./index.css";
import { Separator } from "@kobalte/core/separator";

export default function Home() {
  return (
    <>
      <main class="backdrop-blur-lg backdrop-brightness-70 flex gap-20 h-full w-full justify-center-safe  fixed">

        <div class="text-center self-center flex-col font-[Tinos]">
          <p class="text-7xl text-[150px]">Rei Weeks</p>
          <Separator class="separator w-4/5 m-auto" />
          <p class="text-2xl ">Computer Engineer, Maker,<br /> Photographer, Dancer</p>
        </div>

        <div class="h-13/20 border-x-1 self-center"></div>

        <div class="text-center self-center" >
          <p class="text-[250px] font-[Fleur_De_Leah]">Welcome</p>
        </div>
      </main >
    </>
  );
}
