import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import SafePoints from "./pages/SafePoints";
import Dashboard from "./pages/Dashboard";
import AlertHistory from "./pages/AlertHistory";
import EmergencyContacts from "./pages/EmergencyContacts";
import Login from "./pages/Login";
import About from "./pages/About";
import Responders from "./pages/Responders";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/safe-points" element={<SafePoints />} />
        <Route path="/alerts" element={<AlertHistory />} />
        <Route path="/contacts" element={<EmergencyContacts />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/responders" element={<Responders />} />
      </Routes>
    </>
  );
}

export default App;