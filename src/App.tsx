import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Quiz from "@/pages/Quiz";
import Result from "@/pages/Result";
import Patronus from "@/pages/Patronus";
import Wand from "@/pages/Wand";
import WandResult from "@/pages/WandResult";
import Spells from "@/pages/Spells";
import HouseDetail from "@/pages/HouseDetail";
import WizardCard from "@/pages/WizardCard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
        <Route path="/patronus" element={<Patronus />} />
        <Route path="/wand" element={<Wand />} />
        <Route path="/wand-result" element={<WandResult />} />
        <Route path="/spells" element={<Spells />} />
        <Route path="/house/:houseId" element={<HouseDetail />} />
        <Route path="/wizard-card" element={<WizardCard />} />
      </Routes>
    </Router>
  );
}
