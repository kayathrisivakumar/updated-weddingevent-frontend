import React from "react";

export default function Footer() {
  return (
    <footer
      className="text-center py-3 mt-auto"
      style={{
        background: "#b76e79",
        color: "#fff",
        fontFamily: "Great Vibes, cursive",
        fontSize: "1.2rem",
        letterSpacing: "1px",        
      }}
    >
      &copy; {new Date().getFullYear()} Wedding Event App &mdash; Made with Love by Kayathri
    </footer>
  );
}