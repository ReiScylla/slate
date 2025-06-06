import { Image } from "@kobalte/core/image";
import "./Profile.css";

export default function Profile() {
  return (
    <>
      <div class="flex-col">
        <Image fallbackDelay={600} class="drop-shadow-xl/50">
          <Image.Img
            class=""
            src="/images/profile.svg"
            alt="Rei Weeks"
          />
          <Image.Fallback>Failed to load</Image.Fallback>
        </Image>
        <p class="justify-self-center text-4xl pt-4">Rei Weeks</p>
        <p class="justify-self-center text-cl">she/her</p>
      </div >
    </>

  );

}
