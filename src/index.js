import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import HomePage from "./landing_pages/home/HomePage.js";
import Signup from "./landing_pages/signup/Signup.js";
import  AboutPage from "./landing_pages/about/AboutPage.js";
import  ProductPage from "./landing_pages/products/ProductPage.js";
import PricingPage from "./landing_pages/pricing/PricingPage.js";
import SupportPage from "./landing_pages/support/SupportPage.js";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<SupportPage />} />
    </Routes>
  </BrowserRouter>
);
