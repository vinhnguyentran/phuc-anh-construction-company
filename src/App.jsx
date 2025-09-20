import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServiceSection from "./components/ServiceSection";
import Workflow from "./components/Workflow";
import ProjectSection from "./components/ProjectSection";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
export const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/phuc-anh-construction-company"
            element={
              <div>
                <Navbar />
                <div className="max-w-7xl mx-auto pt-20 px-6"></div>
                <HeroSection />
                <ServiceSection />
                <Workflow />
                <ProjectSection />
                <Contact/>
                <Footer/>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
