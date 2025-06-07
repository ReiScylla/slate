import Description from "~/components/about/Description";
import Profile from "~/components/about/Profile";

export default function About() {
  return (
    <>
      <div class="flex justify-around bg-(--background-color)">
        <div class="m-10 size-full self-center rounded-2xl bg-[url(/images/background.jpg)] bg-cover bg-fixed text-2xl">
          <div class="background-fade rounded-2xl p-20 shadow-xl/20">
            <Description />
          </div>
        </div>
        <div class="p-30">
          <Profile />
        </div>
      </div>
    </>
  );
}
