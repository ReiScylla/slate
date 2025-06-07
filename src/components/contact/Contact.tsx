import Socials from "~/components/Socials";

export default function Contact() {
  return (
    <>
      <div class="bg-(--background-color) p-15">
        <p class="text-6xl font-bold">Contact</p>
        <div class="grid grid-cols-2 grid-rows-2 justify-center justify-items-center gap-5">
          <p class="self-end text-3xl">Want to get in touch?</p>
          <p class="self-end text-3xl">See more at:</p>
          <div class="self-start">
            <div>
              <p>Phone:</p>
              <p class="pl-5">(513)-225-8264</p>
            </div>
            <div>
              <p>Email:</p>
              <p class="pl-5">Reiley.Weeks@gmail.com</p>
            </div>
          </div>
          <div class="self-center">
            <Socials />
          </div>
        </div>
      </div>
    </>
  );
}
