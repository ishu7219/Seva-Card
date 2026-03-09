import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingNav from "./FloatingNav";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f0f9ff]">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 pt-2 pb-32">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Navigation */}
      <FloatingNav />

    </div>
  );
};

export default Layout;