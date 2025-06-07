import { Image } from "@kobalte/core/image";
import "./Profile.css";
import { Link } from "@kobalte/core/link";

export default function Profile() {
  let email = "Reiley.Weeks@gmail.com";
  let emailLink = "mailto:".concat(email);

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
        <p class="justify-self-center text-xl ">she/her</p>

        <p class="justify-self-center text-sm text-(--font-color-faded)">
          <i class="nf nf-dev-gitlab  pr-1"></i>

          <Link class="link" href="https://gitlab.com/reiscylla">
            @reiscylla
          </Link>
        </p>
        <p class="justify-self-center text-sm text-(--font-color-faded)">
          <i class="nf nf-dev-linkedin  pr-1"></i>

          <Link class="link" href="https://www.linkedin.com/in/reiley-weeks/">
            @reiley-weeks
          </Link>
        </p>
        <p class="justify-self-center text-sm text-(--font-color-faded)">
          <i class="nf nf-md-email pr-1"></i>

          <Link class="link" href={emailLink}>
            {email}
          </Link>
        </p>

      </div>
    </>

  );

}
