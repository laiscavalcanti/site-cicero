import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  About,
  Contact,
  Experience,
  Hero,
  Logos,
  Navbar,
  Projects,
} from "../components";

const Home = () => {
  const { hash, key } = useLocation();

  // The router does not scroll to #sections by itself, e.g. from a case study.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <div className="relative z-0">
      <div>
        <Navbar />
        <Hero />
      </div>

      <Logos />

      <Projects />

      <div className="bg-about bg-cover bg-center bg-no-repeat">
        <About />
      </div>
      
      <div
        className="bg-experience bg-cover bg-center bg-no-repeat 
        rounded-tl-[150px] rounded-br-[150px]"
      >
        <div
          className="bg-experienceLight bg-cover bg-center 
        bg-no-repeat rounded-tl-[150px] rounded-br-[130px]"
        >
          <Experience />
        </div>
      </div>
      <div className="relative z-0">
        <Contact />
      </div>
    </div>
  );
};

export default Home;
