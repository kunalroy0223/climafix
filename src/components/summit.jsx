import React, { useEffect, useRef } from "react";
import "../styles/summit.css";
import summitImage from "../assets/images/summit.jpg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaUsers, FaBuilding, FaStar, FaGlobe, FaCalendarAlt } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const Summit = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const underlineRef = useRef(null);
  const paragraphRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Title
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

    // Underline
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

    // Paragraph
    gsap.fromTo(
      paragraphRef.current,
      { opacity: 0, x: -30, skewX: -10 },
      {
        opacity: 1,
        x: 0,
        skewX: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: paragraphRef.current,
          start: "top 90%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // Image
    gsap.fromTo(
      imageRef.current,
      { opacity: 0, scale: 0.95, y: 40 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 90%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // Stats sequentially
    const stats = statsRef.current.querySelectorAll(".stat");
    stats.forEach((stat, i) => {
      const counter = stat.querySelector(".counter");
      const target = +counter.dataset.target;
      const hasPlus = !counter.classList.contains("no-plus");
      const obj = { value: 0 };

      // Animate stat container sequentially
      gsap.fromTo(
        stat,
        { opacity: 0, y: 30, scale: 0.9, rotation: -5 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: stat,
            start: "top 95%",
            toggleActions: "play reverse play reverse",
          },
          delay: i * 0.2, // sequential delay
        }
      );

      // Counter animation
      ScrollTrigger.create({
        trigger: stat,
        start: "top 95%",
        toggleActions: "play reverse play reverse",
        onEnter: () => {
          gsap.to(obj, {
            value: target,
            duration: 1.5,
            ease: "power1.out",
            onUpdate: () => {
              counter.innerText =
                Math.floor(obj.value).toLocaleString() + (hasPlus ? "+" : "");
            },
          });
        },
        onEnterBack: () => {
          gsap.to(obj, {
            value: target,
            duration: 1.5,
            ease: "power1.out",
            onUpdate: () => {
              counter.innerText =
                Math.floor(obj.value).toLocaleString() + (hasPlus ? "+" : "");
            },
          });
        },
        onLeave: () => (counter.innerText = hasPlus ? "0+" : "0"),
        onLeaveBack: () => (counter.innerText = hasPlus ? "0+" : "0"),
      });
    });

    // CTA Button appears **after all stats**
    gsap.fromTo(
      buttonRef.current,
      { opacity: 0, y: 40, scale: 0.8, rotation: -5 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotation: 0,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "bottom bottom",
          toggleActions: "play reverse play reverse",
        },
      }
    );
  }, []);

  return (
    <section className="summit-spotlight" ref={containerRef}>
      <div className="summit-header">
        <h2 className="section-title" ref={titleRef}>
          CLIMAFIX Summit
          <span className="section-underline" ref={underlineRef}></span>
        </h2>
      </div>

      <div className="summit-content">
        <p ref={paragraphRef}>
          India’s largest climate-tech innovation summit, bringing together startups,
          investors, corporate partners, and delegates to explore and scale sustainable solutions.
        </p>

        <div className="summit-visual">
          <img src={summitImage} alt="CLIMAFIX Summit" ref={imageRef} />
        </div>

        <div className="summit-stats" ref={statsRef}>
          <div className="stat">
            <FaUsers className="stat-icon" />
            <span className="counter" data-target="400">0</span> Startups
          </div>
          <div className="stat">
            <FaBuilding className="stat-icon" />
            <span className="counter" data-target="150">0</span> Investors
          </div>
          <div className="stat">
            <FaStar className="stat-icon" />
            <span className="counter" data-target="50">0</span> Corporate Partners
          </div>
          <div className="stat">
            <FaGlobe className="stat-icon" />
            <span className="counter" data-target="1000">0</span> Delegates
          </div>
          <div className="stat">
            <FaCalendarAlt className="stat-icon" />
            <span className="counter no-plus" data-target="3">0</span> Summits Held
          </div>
        </div>

        <button className="cta-button" ref={buttonRef}>
          <FaStar style={{ marginRight: "8px" }} />
          Explore the Summit
        </button>
      </div>
    </section>
  );
};

export default Summit;
