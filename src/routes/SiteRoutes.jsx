import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home"; // Vérifie le chemin exact

export default function SiteRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
