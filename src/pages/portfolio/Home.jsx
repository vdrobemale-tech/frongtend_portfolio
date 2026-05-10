import Navbar from "../../components/portfolio/Navbar.jsx";
import Hero from "../../components/portfolio/Hero.jsx";
import About from "../../components/portfolio/About.jsx";
import Skills from "../../components/portfolio/Skills.jsx";
import Education from "../../components/portfolio/Education.jsx";
import Projects from "../../components/portfolio/Projects.jsx";
import Contact from "../../components/portfolio/Contact.jsx";
import Footer from "../../components/portfolio/Footer.jsx";
import usePortfolioData from "../../hooks/usePortfolioData.js";

export default function Home() {
  const data = usePortfolioData();

  return (
    <div className="bg-ivory text-navy min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero profile={data.profile} />
        <About profile={data.profile} projects={data.projects} />
        <Skills />
        <Education education={data.education} profile={data.profile} loading={data.loadingEducation} />
        <Projects projects={data.projects} loading={data.loadingProjects} />
        <Contact profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
    </div>
  );
}
