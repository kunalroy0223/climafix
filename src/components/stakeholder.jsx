import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaRocket, FaChartLine, FaIndustry, FaLandmark, FaFlask } from "react-icons/fa";
import "../styles/stakeholder.css";

gsap.registerPlugin(ScrollTrigger);

const stakeholdersData = [
  { title: "Startups", description: "Innovative ventures accelerating climate-tech solutions.", icon: <FaRocket /> },
  { title: "Investors", description: "Funding and supporting scalable climate innovations.", icon: <FaChartLine /> },
  { title: "Industry", description: "Collaborating to implement sustainable solutions.", icon: <FaIndustry /> },
  { title: "Government", description: "Policy guidance and ecosystem support for startups.", icon: <FaLandmark /> },
  { title: "Researchers", description: "Driving cutting-edge research in climate technologies.", icon: <FaFlask /> },
];

const Stakeholders = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const underlineRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Title animation (like Summit)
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

    // Underline animation (like Summit)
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

    // Per-card animation (pop-in + subtle rotation)
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, scale: 0.9, rotationY: -10, y: 40 },
        {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          y: 0,
          duration: 0.9,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play reverse play reverse",
          },
          delay: i * 0.2, // sequential entrance
        }
      );
    });
  }, []);

  return (
    <section className="stakeholders-section" ref={sectionRef}>
      <h2 className="stakeholders-title" ref={titleRef}>
        Stakeholders We Assist
        <span className="stakeholders-underline" ref={underlineRef}></span>
      </h2>
      <div className="stakeholders-grid">
        {stakeholdersData.map((stakeholder, idx) => (
          <div
            key={idx}
            className="stakeholder-card"
            ref={(el) => (cardsRef.current[idx] = el)}
          >
            <div className="stakeholder-icon" aria-hidden="true">{stakeholder.icon}</div>
            <h3 className="stakeholder-title">{stakeholder.title}</h3>
            <p className="stakeholder-description">{stakeholder.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stakeholders;
