import { useState, useEffect } from "react";
import { F } from "./constants";
import { injectStyles } from "./Utils";

import Hero         from "./Hero";
import About        from "./About";
import Services     from "./Services";
import Doctors      from "./Doctors";
import Commitment   from "./Commitment";
import Testimonials from "./Testimonials";
import Contact      from "./Contact";

export default function ShantDental() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    injectStyles();
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ fontFamily: F.dm, overflowX: "hidden", background: "#f5f6f8" }}>
      <Hero         visible={visible} />
      <About />
      <Services />
      <Doctors />
      <Commitment />
      <Testimonials />
      <Contact />
    </div>
  );
}