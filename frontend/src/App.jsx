import { Route, Routes } from "react-router-dom";
import Footer from "./components/common/Footer";
import Navbar from "./components/common/Navbar";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ResumeBuilderPage from "./pages/ResumeBuilderPage";
import ShareResumePage from "./pages/ShareResumePage";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/builder" element={<ResumeBuilderPage />} />
        <Route path="/share/:resumeId" element={<ShareResumePage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;