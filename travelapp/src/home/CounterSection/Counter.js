import React, { useEffect, useState, useRef } from "react";
import Odometer from "react-odometerjs";
import "odometer/themes/odometer-theme-default.css";

function Counter() {
  const [start, setStart] = useState(false);
  const sectionRef = useRef(null);

  const [Value1, setValue1] = useState(0);
  const [Value2, setValue2] = useState(0);
  const [Value3, setValue3] = useState(0);

  // 👉 Run odometer only when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);   // start animation
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  // 👉 When "start" becomes true → run counters
  useEffect(() => {
    if (start) {
      setTimeout(() => {
        setValue1(69767);
        setValue2(2352);
        setValue3(45456);
      }, 300);
    }
  }, [start]);

  return (
    <div className="stats-container" ref={sectionRef}>
      <div className="stat">
        <Odometer value={Value1} format="d" duration={1000} />
        <div className="type">Happy Customer</div>
      </div>

      <div className="stat">
        <Odometer value={Value2} format="d" duration={1000} />
        <div className="type">Amazing Tour</div>
      </div>

      <div className="stat">
        <Odometer value={Value3} format="d" duration={1000} />
        <div className="type">Support Case</div>
      </div>
    </div>
  );
}

export default Counter;
