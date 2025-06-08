import "./index.css";
import Hero from "~/components/hero/Hero";
import About from "~/components/about/About";
import Projects from "~/components/projects/Projects";
import Contact from "~/components/contact/Contact";
import PageDivider from "~/components/PageDivider";

export default function Home() {
  return (
    <main>
      <div id="hero">
        <Hero />
      </div>
      <PageDivider />
      <div id="about">
        <About />
      </div>
      <PageDivider />
      <div id="projects">
        <Projects />
      </div>
      <PageDivider />
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}
