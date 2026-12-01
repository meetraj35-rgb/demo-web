import React from "react";
import "../Styles/Footer.css";

export default function Footer() {
  return (
    <footer className="wealthify-footer">
      <span>© {new Date().getFullYear()} Wealthify</span>
      <span>Smart Personal Finance Management System</span>
    </footer>
  );
}