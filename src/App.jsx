import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import Navigation from "./components/layout/Navigation";
import Landing from "./pages/Landing";
import Explore from "./pages/Explore";
import Insights from "./pages/Insights";
import MindBloomStudio from "./pages/MindBloomStudio";
import NotFound from "./pages/NotFound";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/studio" element={<MindBloomStudio />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  useSmoothScroll();

  return (
    <Router>
      <div className="bg-white min-h-screen text-gray-900 overflow-hidden font-sans selection:bg-primary selection:text-white">
        <Navigation />
        <AnimatedRoutes />
        <Toaster position="bottom-right" />
      </div>
    </Router>
  );
}

export default App;
