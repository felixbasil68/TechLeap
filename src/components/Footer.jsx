import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      © {new Date().getFullYear()} TechLeap Academy — All Rights Reserved.
    </footer>
  );
}

export default Footer;
