// CTASection.jsx
import React, { useEffect, useRef } from "react";
import { FaArrowRight, FaHandsHelping } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/cta.css";

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const underlineRef = useRef(null);
  const subtitleRef = useRef(null);
  const primaryBtnRef = useRef(null);
  const secondaryBtnRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Title animation (like Initiatives/Summit)
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, rotationX: -15, y: -50 },
      {
        opacity: 1,
        rotationX: 0,
        y: 0,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // Underline animation
    gsap.fromTo(
      underlineRef.current,
      { scaleX: 0, transformOrigin: "left center", opacity: 0 },
      {
        scaleX: 1,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: underlineRef.current,
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // Subtitle animation
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: subtitleRef.current,
          start: "top 90%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // Primary button animation
    gsap.fromTo(
      primaryBtnRef.current,
      { opacity: 0, y: 20, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: primaryBtnRef.current,
          start: "top 95%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // Secondary button animation
    if (secondaryBtnRef.current) {
      gsap.fromTo(
        secondaryBtnRef.current,
        { opacity: 0, y: 20, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: secondaryBtnRef.current,
            start: "top 95%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section className="cta-section" ref={sectionRef}>
      <h2 className="cta-title" ref={titleRef}>
        Join the Climate Innovation Movement
        <span className="cta-underline" ref={underlineRef}></span>
      </h2>
      <p className="cta-subtitle" ref={subtitleRef}>
        Connect with startups, investors, and industry leaders to shape a sustainable future.
      </p>
      <div className="cta-buttons">
        <button className="cta-primary" ref={primaryBtnRef}>
          Join the Summit <FaArrowRight style={{ marginLeft: "8px" }} />
        </button>
        <button className="cta-secondary" ref={secondaryBtnRef}>
          Get Involved <FaHandsHelping style={{ marginLeft: "8px" }} />
        </button>
      </div>
    </section>
  );
};

export default CTA;
