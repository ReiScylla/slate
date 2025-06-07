import { Link } from "@kobalte/core/link";

export default function Socials() {
  let email = "Reiley.Weeks@gmail.com";
  let emailLink = "mailto:".concat(email);
  return (
    <>
      <p class="justify-self-center text-sm text-(--font-color-faded)">
        <i class="nf nf-dev-gitlab pr-1"></i>

        <Link class="link" href="https://gitlab.com/reiscylla">
          @reiscylla
        </Link>
      </p>
      <p class="justify-self-center text-sm text-(--font-color-faded)">
        <i class="nf nf-dev-linkedin pr-1"></i>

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
    </>
  );
}
