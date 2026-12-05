import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import WaterQuality from "./pages/WaterQuality";
import DockWebcam from "./pages/DockWebcam";
import ModulePage from "./components/ModulePage";
import LearningPage from "./components/LearningPage";
import WaterQualityLearning from "./pages/WaterQualityLearning";
import DockWebcamLearning from "./pages/DockWebcamLearning";
import WeatherLearning from "./pages/WeatherLearning";
import Weather from "./pages/weather";
import SiteFooter from "./components/SiteInfo";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="flex min-h-screen flex-col">
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/WaterQuality" element={<WaterQuality />} />
            <Route path="/DockWebcam" element={<DockWebcam />} />
            <Route path="/Weather" element={<Weather />} />
            <Route path="/WaterQuality/learning" element={<WaterQualityLearning />} />
            <Route path="/Weather/learning" element={<WeatherLearning />} />
            <Route path="/DockWebcam/learning" element={<DockWebcamLearning />} />
            <Route
              path="/ModulePage"
              element={
                <ModulePage
                  title="Module Page"
                  moduleDescription="Description of my module."
                  learningDescription="Plain language explanation here."
                  content="Content goes here."
                  dataPagePath="/ModulePage"
                  learningPagePath="/LearningPage"
                />
              }
            />
            <Route
              path="/LearningPage"
              element={
                <LearningPage
                  title="Module Page"
                  description="Description of my module."
                  stepTitle="Step title placeholder"
                  introduction="Introduction placeholder"
                  content="Content placeholder"
                  question="Question placeholder"
                  optionA="Option A placeholder"
                  optionB="Option B placeholder"
                  optionC="Option C placeholder"
                  dataPagePath="/ModulePage"
                  learningPagePath="/LearningPage"
                />
              }
            />
          </Routes>
        </div>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}
