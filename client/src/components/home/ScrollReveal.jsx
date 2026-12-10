"use client";

import { useEffect, useRef, useState } from "react";
import Fade from "@mui/material/Fade";
import Grow from "@mui/material/Grow";

// Animates content with Material UI Fade/Grow whenever scrolled into view (up or down)
export default function ScrollReveal({
  children,
  variant = "fade",
  timeout = 600,
  delay = 0,
  className = "",
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          setIsVisible(entries[i].isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const transitionStyle = delay ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <div ref={containerRef} className={className}>
      {variant === "grow" ? (
        <Grow in={isVisible} timeout={timeout} style={transitionStyle}>
          <div className={className}>{children}</div>
        </Grow>
      ) : (
        <Fade in={isVisible} timeout={timeout} style={transitionStyle}>
          <div className={className}>{children}</div>
        </Fade>
      )}
    </div>
  );
}
