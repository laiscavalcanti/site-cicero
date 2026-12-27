import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { About, Contact, Experience, Hero, Projects } from "./components";
import { Home, CaseStudy } from "./pages";
import { cases, unlistedCases } from "./constants/cases";

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/hero" element={<Hero />} />
      <Route path="/about" element={<About />} />
      <Route path="/cases" element={<Projects />} />
      <Route path="/experience" element={<Experience />} />
      <Route path="/contact" element={<Contact />} />
      {[...cases, ...unlistedCases].map((study) => (
        <Route key={study.path} path={study.path} element={<CaseStudy study={study} />} />
      ))}
      <Route path="*" element={<Home />} />
    </Routes>
  </Router>
);

export default App;
