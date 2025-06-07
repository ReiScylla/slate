import "./index.css";
import Hero from "~/components/hero/Hero";
import About from "~/components/about/About";
import Projects from "~/components/projects/Projects";
import Contact from "~/components/contact/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <div class="shadow-xl/50">
        <About />
      </div>
      <Projects />
      <div class="shadow-xl/50">
        <Contact />
      </div>
    </main>
  );
}
