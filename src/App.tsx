import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

// Pages / Components
import { Registration } from "./components/Registration";
import { Apply } from "./components/Apply";
import { Login } from "./components/Login";
import { DigitalCard } from "./components/DigitalCard";
import { Scanner } from "./components/Scanner";
import { Dashboard } from "./components/Dashboard";
import { PartnerDashboard } from "./components/PartnerDashboard";
import { FAQ } from "./components/FAQ";

function App() {
  return (
    <Router>

      <Layout>

        <Routes>

          {/* Home */}
          <Route path="/" element={<Registration />} />

          {/* Apply Page */}
          <Route path="/apply" element={<Apply />} />

          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/* Digital Card */}
          <Route path="/card" element={<DigitalCard />} />

          {/* Scanner */}
          <Route path="/scanner" element={<Scanner />} />

          {/* Partner Dashboard */}
          <Route path="/partner-dashboard" element={<PartnerDashboard />} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<Dashboard />} />

          {/* FAQ */}
          <Route path="/faq" element={<FAQ />} />

        </Routes>

      </Layout>

    </Router>
  );
}

export default App;