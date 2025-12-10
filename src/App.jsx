import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { About, Contact, Experience, Hero } from "./components";

import {
  Home,
  LearningExperienceDesign,
  Cases,
  SystemicBilingual,
  CanvaOnline,
  Minotaur,
  BaladePrata, 
  Comma, 
  Automobile,
  Agritech,
  Microlearning
} from "./pages";

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hero" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/comma" element={<Comma/>} />
          <Route path="/automobile" element={<Automobile/>} />
          <Route
            path="/learning-experience-design"
            element={<LearningExperienceDesign />}
          />
          <Route path="/systemic-bilingual" element={<SystemicBilingual />} />
          <Route path="/canva-online" element={<CanvaOnline />} />
          <Route path="/Minotaur" element={<Minotaur />} />
          <Route path="/bala-de-prata" element={<BaladePrata />} />
          <Route path="/agritech" element={<Agritech />} />
          <Route path="/microlearning" element={<Microlearning />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
