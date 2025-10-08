import React, { useEffect, useRef } from "react";
import { FaUsers, FaFileAlt, FaGlobe, FaHandshake } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/initiatives.css";

gsap.registerPlugin(ScrollTrigger);

const initiativesData = [
  {
    title: "CLIMAFIX500",
    description: "Empowering 500 climate startups through mentorship and exposure.",
    icon: <FaUsers />,
  },
  {
    title: "Reports",
    description: "Insightful, data-driven climate intelligence reports.",
    icon: <FaFileAlt />,
  },
  {
    title: "Updates",
    description: "Curated news and innovations in climate-tech worldwide.",
    icon: <FaGlobe />,
  },
  {
    title: "Consulting",
    description: "Tailored consulting and research for stakeholders.",
    icon: <FaHandshake />,
  },
];

const Initiatives = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const underlineRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Title animation like Summit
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

    // Underline animation like Summit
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

    // Cards animation (pop-in + fade)
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { scale: 0.7, rotationX: -15, rotationY: 15, opacity: 0 },
        {
          scale: 1,
          rotationX: 0,
          rotationY: 0,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    });
  }, []);

  return (
    <section className="initiatives-section" ref={sectionRef}>
      <h2 className="initiatives-title" ref={titleRef}>
        Our Initiatives
        <span className="initiatives-underline" ref={underlineRef}></span>
      </h2>

      <div className="initiatives-grid">
        {initiativesData.map((initiative, idx) => (
          <div
            className="initiative-card"
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
          >
            <div className="initiative-icon">{initiative.icon}</div>
            <h3 className="initiative-title">{initiative.title}</h3>
            <p className="initiative-description">{initiative.description}</p>
            <button className="initiative-cta">Learn More</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Initiatives;
