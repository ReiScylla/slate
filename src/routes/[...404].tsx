import { A } from "@solidjs/router";

export default function NotFound() {
  return (
    <main class="text-center mx-auto p-4">
      <h1 class="max-6-xs text-6xl  text-(--font-color-primary) font-thin uppercase my-16">Error loading page</h1>
      <h3 class="max-6-xs text-2xl  text-(--font-color-faded) font-thin my-16">Does not exist</h3>
    </main>
  );
}
