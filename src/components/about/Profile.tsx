import { Image } from "@kobalte/core/image";
import Socials from "~/components/Socials";

export default function Profile() {
  return (
    <>
      <div class="flex-col">
        <Image fallbackDelay={600} class="drop-shadow-xl/50">
          <Image.Img
            class="justify-self-center"
            src="/images/profile.svg"
            alt="Rei Weeks"
          />
          <Image.Fallback>Failed to load</Image.Fallback>
        </Image>
        <p class="justify-self-center pt-4 text-4xl">Rei Weeks</p>
        <p class="justify-self-center text-xl">she/her</p>
        <Socials />
      </div>
    </>
  );
}
