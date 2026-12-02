import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="wealthify-layout">

      <Navbar />

      <div className="wealthify-layout-body">

        <div className="wealthify-content">

          <main
            id="wealthify-main"
            className="container-fluid py-4 px-3 px-lg-4"
          >
            <Outlet />
          </main>

          <Footer />

        </div>

      </div>

    </div>
  );
}