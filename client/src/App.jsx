import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/navbar";
import LandingPage from "./pages/LandingPage";
import UserDashboard from "./components/username";
import PtrPage from "./pages/PtrPage";
import SmishingPage from "./pages/SmishingPage";
import PhishingPage from "./pages/phishing";
import Url_encoding from "./pages/Url_encoding";
import SOA from "./pages/SOA";
import Caa_page from "./pages/Caa_page";
import EmailHealthCheck from "./pages/emailBody";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import UserGuideline from "./pages/guidelines";
import GIFDecoder from "./pages/GIFDecoder";
import PrivateRoute from "./components/privateRoute";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route element={<PrivateRoute />}></Route> */}
        <Route path="/dash_board" element={<UserDashboard />} />
        <Route path="/phishing" element={<PhishingPage />} />
        <Route path="/smishing" element={<SmishingPage />} />
        <Route path="/ptr" element={<PtrPage />} />
        <Route path="/urlencoding" element={<Url_encoding />} />
        <Route path="/soa" element={<SOA />} />
        <Route path="/caa" element={<Caa_page />} />
        <Route path="/email" element={<EmailHealthCheck />} />
        <Route path="/guidelines" element={<UserGuideline />} />
        <Route path="/gifdecoder" element={<GIFDecoder />} />
      </Routes>
    </Router>
  );
}

export default App;
