import React, { useEffect, useRef } from "react";
import "../styles/about.css";
import eco from "../assets/videos/sustainibility.mp4";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const underlineRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Reset opacity for safety
    [titleRef.current, underlineRef.current, videoRef.current, contentRef.current].forEach(el => {
      gsap.set(el, { opacity: 0 });
    });

    // 1️⃣ Title animation
    gsap.fromTo(
      titleRef.current,
      { y: -40, rotationX: -15, opacity: 0 },
      {
        y: 0,
        rotationX: 0,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

// 2️⃣ Underline animation – updated
gsap.fromTo(
  underlineRef.current,
  { scaleX: 0, transformOrigin: "left center", opacity: 0, rotation: -5 },
  {
    scaleX: 1,
    opacity: 1,
    rotation: 0,
    duration: 1.2,
    ease: "back.out(1.7)", // smoother, springy effect
    scrollTrigger: {
      trigger: underlineRef.current,
      start: "top 85%",
      toggleActions: "play reverse play reverse",
    },
  }
);


    // 3️⃣ Video animation
    gsap.fromTo(
      videoRef.current,
      { y: 60, scale: 0.9, rotation: 2, opacity: 0 },
      {
        y: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 1.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: videoRef.current,
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // 4️⃣ Paragraph animation
    gsap.fromTo(
      contentRef.current,
      { x: 100, skewX: -10, opacity: 0 },
      {
        x: 0,
        skewX: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // Optional floating effects
    gsap.to(videoRef.current, {
      y: -20,
      scale: 1.02,
      ease: "power1.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.to(contentRef.current, {
      rotationY: 5,
      ease: "power1.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section className="climafix-about" ref={containerRef}>
<div className="climafix-about__title-wrapper">
  <h2 className="climafix-about__title" ref={titleRef}>
    About Us
    <span className="climafix-about__underline" ref={underlineRef}></span>
  </h2>
</div>

      <div className="climafix-about__container">
        <div className="climafix-about__video">
          <video
            ref={videoRef}
            src={eco}
            autoPlay
            muted
            loop
            playsInline
          ></video>
        </div>
        <div className="climafix-about__content" ref={contentRef}>
          <p>
            CLIMAFIX, a division of{" "}
            <a href="#eai" className="climafix-link">
              EAI (Energy Alternatives India)
            </a>
            , drives climate innovations and supports climate tech startups. As India’s leading climate innovation intelligence provider, we empower startups and innovators to fast-track their solutions and connect with the market. Through initiatives like the{" "}
            <a href="#summit" className="climafix-link">
              CLIMAFIX summit
            </a>
            , which brings together startups, investors, and industry leaders to explore, discuss, and advance solutions for decarbonization and environmental sustainability, we foster a vibrant climate-tech ecosystem. Join us in shaping the future of climate technology.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
