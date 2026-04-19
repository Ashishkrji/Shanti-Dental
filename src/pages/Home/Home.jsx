import React, { useState, useEffect } from "react";
import { injectStyles } from "./Utils";

import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Doctors from "./Doctors";
import Testimonials from "./Testimonials";
import Contact from "./Contact";
import Commitment from './Commitment';

const Home = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    injectStyles();
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        overflowX: "hidden",
        background: "#f5f6f8",
      }}
    >
      <Hero visible={visible} />
      <About />
      <Services />
      <Doctors />
      <Commitment />
      <Testimonials />
      <Contact />
    </div>
  );
};

export default Home;
