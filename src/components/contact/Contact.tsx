import Socials from "~/components/Socials";

export default function Contact() {
  return (
    <>
      <div class="flex justify-around bg-(--background-color) p-15">
        <div>
          <p class="text-4xl">Want to get in touch?</p>
          <div class="pt-5 pl-10">
            <p>Phone:</p>
            <p>(513)-225-8264</p>
            <p>Email:</p>
            <p>Reiley.Weeks@gmail.com</p>
          </div>
        </div>
        <div class="self-center">
          <Socials />
        </div>
      </div>
    </>
  );
}
