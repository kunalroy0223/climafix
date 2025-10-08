import React, { useEffect, useRef } from 'react';
import '../styles/hero.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const circlesRef = useRef(null);

  useEffect(() => {
    // Title animation
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: -50, rotationX: -15 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        }
      }
    );

    // Subtitle animation
    gsap.fromTo(subtitleRef.current,
      { opacity: 0, x: -100, skewX: 15 },
      {
        opacity: 1,
        x: 0,
        skewX: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: subtitleRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        }
      }
    );

    // CTA buttons sequential animation
    Array.from(ctaRef.current.children).forEach((btn, i) => {
      gsap.fromTo(btn,
        { opacity: 0, scale: 0.7, rotation: -10 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: btn,
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
          delay: i * 0.2,
        }
      );
    });

    // Floating circles animation (scrub on scroll)
    gsap.to(circlesRef.current.children, {
      y: -20,
      stagger: 0.2,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: circlesRef.current,
        start: 'top 90%',
        end: 'bottom top',
        scrub: true,
      }
    });

  }, []);

  return (
    <section id="Home" className="hero">
      <div className="floating-circles" ref={circlesRef}>
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
      </div>

      <div className="content">
        <h1 className="title" ref={titleRef}>Building a Greener Tomorrow</h1>
        <p className="subtitle" ref={subtitleRef}>
          Connecting innovators, investors, and policymakers to make climate-tech solutions a reality
        </p>
        <div className="cta-container" ref={ctaRef}>
          <button className="cta-btn primary">Explore Work</button>
          <button className="cta-btn secondary">Learn More</button>
        </div>
      </div>

      <div className="wavy-section">
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="wave"></div>
      </div>
    </section>
  );
};

export default Hero;
