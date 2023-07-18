import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Projects,
} from "./components";

import { Home, LearningExperienceDesign, Cases, SystemicBilingual } from "./pages";

const App = () => {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} /> 
          <Route path="/hero" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/learning-experience-design"
            element={<LearningExperienceDesign />}
          />
           <Route
            path="/systemic-bilingual"
            element={<SystemicBilingual />}
          />
        </Routes>
      </Router>
    </>
  );
};

export default App;
