import React from "react";
import Community from "../components/landing/community/Community";
import Join from "../components/landing/join/Join";
import Navbar from "../components/landing/navbar/Navbar";
import Footer from "../components/landing/footer/Footer";
import Dedicated from "../components/landing/dedicated/Dedicated";
import Hero from "../components/landing/hero/Hero";
import Find from "../components/landing/find/Find";

const Landing = () => {
  return (
    <div>
      <Navbar />
      <div className="home-content">
        <Hero />
        <Find />
        <Join />
        <Dedicated />
        <Community />
        <Footer />
      </div>
    </div>
  );
};

export default Landing;
