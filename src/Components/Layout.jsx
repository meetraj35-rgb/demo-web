import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout() {
  const [openPath, setOpenPath] = useState(null);
  const { pathname } = useLocation();
  const sidebarOpen = openPath === pathname;

  return (
    <div className="wealthify-layout">
      <Navbar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setOpenPath(sidebarOpen ? null : pathname)}
      />

      <div className="wealthify-layout-body">
        <Sidebar open={sidebarOpen} onNavigate={() => setOpenPath(null)} />

        <div className="wealthify-content">
          <main id="wealthify-main" className="container-fluid py-4 px-3 px-lg-4">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}