import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Users, Globe,
  Monitor, ChevronLeft, ChevronRight,
  MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube,
  Quote, Sparkles, X, ArrowRight, ArrowDown, ArrowUpRight, CheckCircle2,
  Star, TrendingUp, Clock, MessageSquare, Send,
  ShieldCheck, BookOpen, Target, Award, Compass, AlertCircle
} from 'lucide-react';

// Import local logo from assets
import logo from './assets/logo.png';
import homeImg from './assets/homee.jpeg';
import officeImg from './assets/office.jpeg';
import image1 from './assets/image1.jpeg';
import img2 from './assets/img2.jpeg';
import img3 from './assets/img3.jpeg';
import img4 from './assets/img4.jpeg';
import classImg from './assets/class.jpeg';
import closImg from './assets/clos.jpeg';

// Import Mentor Images
import mentor1Img from './assets/mentor 1.jpeg';
import mentor2Img from './assets/mentor 2.jpeg';
import mentor3Img from './assets/mentor 3.jpeg';
import mentor4Img from './assets/mentor 4.jpeg';
import mentor5Img from './assets/mentor 5.webp';

const MENTORS_DATA = [
  {
    name: "KRISHNAMOORTHI VENKATACHALAM",
    title: "Chairman",
    img: mentor1Img,
    badge: "Chairman",
    bio: "Over 40 years of market experience, providing strategic leadership and educational vision."
  },
  {
    name: "PRAVEEN PATHIYIL",
    title: "Academic Director",
    img: mentor2Img,
    badge: "Academic Director",
    bio: "Over 20 years in fund management and technical analysis, steering academic direction."
  },
  {
    name: "ABDUL JALEEL",
    title: "Head of Operations",
    img: mentor5Img,
    badge: "Head of Operations",
    bio: "Nearly three decades in gold markets, leading operational coordination and delivery."
  },
  {
    name: "MUHAMMED H",
    title: "Academic Head",
    img: mentor3Img,
    badge: "Academic Head",
    bio: "Specialist in gold and technical analysis, guiding mentor coordination and training."
  },
  {
    name: "HUNISH KUMAR",
    title: "Risk Management & Quantitative Mentor",
    img: mentor4Img,
    badge: "Faculty Mentor",
    bio: "Specialist in algorithmic risk modeling and quantitative market strategies."
  }
];

// ==========================================
// MEMOIZED HARDWARE-ACCELERATED MENTOR SLIDER
// ==========================================
const MentorsSliderSection = React.memo(() => {
  const sliderRef = useRef(null);
  const isPausedRef = useRef(false);
  const scrollPosRef = useRef(0);
  const resumeTimeoutRef = useRef(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  // 6 identical copies of MENTORS_DATA for completely seamless infinite loop in both directions
  const repeatedMentors = [
    ...MENTORS_DATA,
    ...MENTORS_DATA,
    ...MENTORS_DATA,
    ...MENTORS_DATA,
    ...MENTORS_DATA,
    ...MENTORS_DATA
  ];

  // Initialize scroll position to middle sets and run smooth RAF auto-glide
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    // Center to set 2 after mount
    const initTimer = setTimeout(() => {
      if (slider) {
        const singleSetWidth = slider.scrollWidth / 6;
        if (singleSetWidth > 0) {
          slider.scrollLeft = singleSetWidth * 2;
          scrollPosRef.current = singleSetWidth * 2;
        }
      }
    }, 120);

    let animationFrameId;
    let lastTime = performance.now();
    const speed = 0.75; // Smooth cinematic glide speed

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 16.67, 2);
      lastTime = now;

      if (!isPausedRef.current && sliderRef.current) {
        const s = sliderRef.current;
        scrollPosRef.current += speed * dt;

        const singleSetWidth = s.scrollWidth / 6;
        if (singleSetWidth > 0) {
          // Wrap around seamlessly when passing boundary of middle sets
          if (scrollPosRef.current >= singleSetWidth * 4) {
            scrollPosRef.current -= singleSetWidth * 2;
          } else if (scrollPosRef.current <= singleSetWidth * 1) {
            scrollPosRef.current += singleSetWidth * 2;
          }
        }

        s.scrollLeft = scrollPosRef.current;
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(initTimer);
      cancelAnimationFrame(animationFrameId);
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, []);

  // Update position tracker when manual scroll occurs while paused
  const handleScrollEvent = () => {
    if (isPausedRef.current && sliderRef.current) {
      scrollPosRef.current = sliderRef.current.scrollLeft;
    }
  };

  // Helper to calculate exact step width based on card width + gap
  const getStepWidth = () => {
    if (!sliderRef.current) return 360;
    const card = sliderRef.current.querySelector('.mentor-slider-card');
    if (card) {
      const cardRect = card.getBoundingClientRect();
      return cardRect.width + 28; // Card width + gap
    }
    return 360;
  };

  // Handle arrow clicks to slide left or right
  const handleScroll = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    isPausedRef.current = true;
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);

    const step = getStepWidth();
    const delta = direction === 'right' ? step : -step;

    slider.scrollBy({
      left: delta,
      behavior: 'smooth'
    });

    // Resume auto-scroll smoothly after settling
    resumeTimeoutRef.current = setTimeout(() => {
      if (sliderRef.current) {
        const s = sliderRef.current;
        const singleSetWidth = s.scrollWidth / 6;
        if (singleSetWidth > 0) {
          let cur = s.scrollLeft;
          if (cur >= singleSetWidth * 4) {
            cur -= singleSetWidth * 2;
            s.scrollLeft = cur;
          } else if (cur <= singleSetWidth * 1) {
            cur += singleSetWidth * 2;
            s.scrollLeft = cur;
          }
          scrollPosRef.current = cur;
        }
      }
      isPausedRef.current = false;
    }, 800);
  };

  // Mouse drag support for desktop
  const handleMouseDown = (e) => {
    if (!sliderRef.current) return;
    if (e.target.closest('button')) return;
    isDraggingRef.current = true;
    isPausedRef.current = true;
    startXRef.current = e.pageX - sliderRef.current.offsetLeft;
    startScrollLeftRef.current = sliderRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    sliderRef.current.scrollLeft = startScrollLeftRef.current - walk;
    scrollPosRef.current = sliderRef.current.scrollLeft;
  };

  const handleMouseUpOrLeave = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      if (sliderRef.current) scrollPosRef.current = sliderRef.current.scrollLeft;
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
      isPausedRef.current = false;
    }
  };

  return (
    <div className="relative z-10">
      <div className="text-center mb-10 pointer-events-none select-none">
        <span className="font-sans uppercase text-gold text-[11px] tracking-[0.25em] font-semibold block mb-3">
          FACULTY & MENTORSHIP
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white font-bold tracking-wide">
          Meet Our Distinguished Mentors
        </h2>
        <div className="w-[80px] h-[2px] bg-gold mx-auto mt-4 opacity-70"></div>
        <p className="text-xs sm:text-sm text-white/60 font-light max-w-[650px] mx-auto mt-4 leading-relaxed">
          Direct guidance from industry experts and institutional market leaders dedicated to your professional growth.
        </p>
      </div>

      {/* Interactive Slider Track Container - Non-stop movement */}
      <div 
        className="relative w-full py-4 group/slider"
        onTouchStart={() => {
          isPausedRef.current = true;
        }}
        onTouchEnd={() => {
          if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
          resumeTimeoutRef.current = setTimeout(() => {
            if (sliderRef.current) scrollPosRef.current = sliderRef.current.scrollLeft;
            isPausedRef.current = false;
          }, 800);
        }}
      >
        {/* Subtle Gradient Edge Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#0c0103] via-[#0c0103]/80 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#0c0103] via-[#0c0103]/80 to-transparent z-20 pointer-events-none"></div>

        {/* Floating Left Navigation Arrow */}
        <button
          type="button"
          onClick={() => handleScroll('left')}
          aria-label="Previous Mentor"
          className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 rounded-full bg-[#1c0206]/95 border-2 border-gold/70 text-gold flex items-center justify-center shadow-[0_4px_25px_rgba(0,0,0,0.8),0_0_20px_rgba(201,162,77,0.35)] hover:bg-gold hover:text-[#1c0206] hover:border-gold hover:scale-110 hover:shadow-[0_0_30px_rgba(201,162,77,0.7)] active:scale-95 transition-all duration-300 cursor-pointer backdrop-blur-md group/arrow focus:outline-none focus:ring-2 focus:ring-gold"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 transition-transform group-hover/arrow:-translate-x-0.5" />
        </button>

        {/* Floating Right Navigation Arrow */}
        <button
          type="button"
          onClick={() => handleScroll('right')}
          aria-label="Next Mentor"
          className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 rounded-full bg-[#1c0206]/95 border-2 border-gold/70 text-gold flex items-center justify-center shadow-[0_4px_25px_rgba(0,0,0,0.8),0_0_20px_rgba(201,162,77,0.35)] hover:bg-gold hover:text-[#1c0206] hover:border-gold hover:scale-110 hover:shadow-[0_0_30px_rgba(201,162,77,0.7)] active:scale-95 transition-all duration-300 cursor-pointer backdrop-blur-md group/arrow focus:outline-none focus:ring-2 focus:ring-gold"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 transition-transform group-hover/arrow:translate-x-0.5" />
        </button>

        {/* Smooth Scrollable Container */}
        <div
          ref={sliderRef}
          onScroll={handleScrollEvent}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          className="flex overflow-x-auto scrollbar-none py-6 px-4 sm:px-6 select-none cursor-grab active:cursor-grabbing"
          style={{ scrollBehavior: 'auto' }}
        >
          {/* Cards Strip */}
          <div className="flex w-max gap-6 sm:gap-8">
            {repeatedMentors.map((mentor, idx) => (
              <div
                key={idx}
                className="mentor-slider-card w-[280px] sm:w-[320px] md:w-[340px] flex-shrink-0 bg-gradient-to-b from-[#1a0509] to-[#0d0204] border border-gold/25 rounded-2xl overflow-hidden shadow-xl hover:border-gold hover:shadow-[0_0_25px_rgba(201,162,77,0.3)] transition-all duration-300 group/card cursor-pointer mentor-card-gpu"
              >
                {/* Mentor Image Container */}
                <div className="relative h-[320px] sm:h-[360px] overflow-hidden bg-black/60">
                  <img
                    src={mentor.img}
                    alt={`${mentor.name}, ${mentor.title} at Beever Academy Dubai`}
                    width="340"
                    height="360"
                    decoding="async"
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover/card:scale-105 transition-transform duration-500 ease-out mentor-card-gpu"
                  />
                  {/* Gradient overlay for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0204] via-[#0d0204]/30 to-transparent opacity-90 pointer-events-none"></div>

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 z-10 pointer-events-none">
                    <span className="px-3 py-1 bg-[#240000]/95 border border-gold/40 rounded-full text-[10px] font-sans font-semibold tracking-wider text-gold uppercase shadow-md">
                      {mentor.badge}
                    </span>
                  </div>
                </div>

                {/* Mentor Info & Label */}
                <div className="p-6 relative z-10 bg-[#0d0204] border-t border-gold/10">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide uppercase group-hover/card:text-gold transition-colors duration-300 leading-snug min-h-[56px] flex items-center">
                    {mentor.name}
                  </h3>
                  <p className="text-xs font-sans text-gold/90 font-medium tracking-wider mt-1 uppercase">
                    {mentor.title}
                  </p>
                  {mentor.bio && (
                    <p className="text-[11.5px] text-white/70 font-light leading-relaxed mt-2.5 min-h-[36px] group-hover/card:text-white/90 transition-colors duration-300">
                      {mentor.bio}
                    </p>
                  )}
                  <div className="w-full h-[1px] bg-gradient-to-r from-gold/30 via-gold/10 to-transparent mt-4 mb-3"></div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold text-white/50 group-hover/card:text-gold transition-colors duration-300">
                    <span>Beever Academy Faculty</span>
                    <Sparkles className="w-3 h-3 text-gold/70" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
});

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// LIGHTWEIGHT THROTTLE UTILITY
// ==========================================
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ==========================================
// MEMOIZED BLOG/CAMPUS LIFE CARDS COMPONENT
// ==========================================
const InsideGalleryCardItem = React.memo(({ card, i }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inside-card-el relative bg-white border border-black/10 rounded-2xl overflow-visible shadow-sm hover:shadow-[0_20px_50px_-10px_rgba(212,175,55,0.3)] hover:border-gold/80 inside-card-transition flex flex-col justify-between group w-full cursor-pointer hover:z-[80]"
    >
      {/* Restrained Gold Light-Following Effect */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500 z-30 overflow-hidden"
        style={{
          opacity: mousePos.opacity,
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(212, 175, 55, 0.08), transparent 70%)`
        }}
      />

      {/* Fixed Height Image Placeholder Container */}
      <div className="relative h-[250px] w-full rounded-t-2xl z-20 overflow-visible">
        {/* The Image Element Pops Out far outside its Placeholder margin space (scale-150 / 50% larger) on hover */}
        <div className="inside-img-pop-wrapper absolute inset-0 rounded-t-2xl overflow-hidden bg-black/90 group-hover:scale-[1.5] group-hover:-translate-y-8 group-hover:z-[100] group-hover:rounded-2xl group-hover:shadow-[0_35px_90px_-10px_rgba(0,0,0,0.9),0_0_35px_rgba(212,175,55,0.5)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
          {/* Card Main Image */}
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
              loading="lazy"
              decoding="async"
              width="600"
              height="400"
            />

          {/* Burgundy Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/90 via-burgundy-dark/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-700 ease-out"></div>

          {/* Financial Market Wave Overlay */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-25 group-hover:opacity-40 transition-opacity duration-700"
            viewBox="0 0 600 250" 
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <linearGradient id={`chart-grad-${i}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.15" />
                <stop offset="50%" stopColor="#F3E5AB" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            
            <g stroke="#D4AF37" strokeWidth="0.8" opacity="0.6">
              <line x1="140" y1="120" x2="140" y2="170" strokeWidth="0.8" />
              <rect x="136" y="135" width="8" height="20" fill="#D4AF37" fillOpacity="0.4" stroke="none" />
              
              <line x1="300" y1="80" x2="300" y2="140" strokeWidth="0.8" />
              <rect x="296" y="92" width="8" height="30" fill="#D4AF37" fillOpacity="0.5" stroke="none" />
              
              <line x1="460" y1="100" x2="460" y2="165" strokeWidth="0.8" />
              <rect x="456" y="115" width="8" height="32" fill="#D4AF37" fillOpacity="0.3" stroke="none" />
            </g>

            <path
              d="M 0 170 Q 100 145 200 175 T 400 130 T 600 140"
              stroke={`url(#chart-grad-${i})`}
              strokeWidth="1.5"
              className="market-chart-line"
            />
          </svg>

          {/* Title & Explore Indicator Container */}
          <div className="absolute bottom-5 left-6 right-6 z-20">
            <h4 className="font-serif text-xl text-white font-medium drop-shadow-md transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
              {card.title}
            </h4>

            {/* Minimal EXPLORE → Indicator */}
            <div className="flex items-center gap-2 mt-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] text-[11px] font-sans font-semibold tracking-[0.18em] text-gold uppercase">
              <span>EXPLORE</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white flex flex-col justify-between flex-grow rounded-b-2xl">
        <p className="text-xs text-text-secondary leading-relaxed font-sans">{card.desc}</p>
        <div className="mt-4 pt-4 border-t border-black/5 flex items-center justify-between">
          <span className="text-[10px] uppercase font-sans font-semibold tracking-wider text-gold-dark/80">
            Beever Academy
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold transition-colors duration-300"></span>
        </div>
      </div>
    </div>
  );
});

const InsideGalleryCards = React.memo(() => {
  const cards = [
    {
      title: "Interactive Learning Sessions",
      img: img4,
      desc: "Engage in collaborative workshops using modern educational technology and collaborative teaching setups."
    },
    {
      title: "Expert-Led Workshops",
      img: img3,
      desc: "Gain hands-on problem solving insights led directly by top industry practitioners."
    },
    {
      title: "Collaborative Learning Environment",
      img: classImg,
      desc: "Modern study environments built to nurture teamwork, cooperation, and group study projects."
    },
    {
      title: "Professional Mentorship",
      img: image1,
      desc: "One-on-one professional counseling guidance to layout clear long-term career growth plans."
    },
    {
      title: "Career Development Programs",
      img: img2,
      desc: "Rigorous physical and strategic preparation designed to cultivate confidence and leadership."
    },
    {
      title: "Advanced Trading Classrooms",
      img: closImg,
      desc: "State-of-the-art academic classrooms equipped with dual-screen trading stations and immersive learning facilities."
    }
  ];

  return (
    <div className="inside-grid-el grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left relative">
      {cards.map((card, i) => (
        <InsideGalleryCardItem key={i} card={card} i={i} />
      ))}
    </div>
  );
});

// ==========================================
// LIGHTWEIGHT ELEGANT CURSOR SPARKLE TRAIL
// ==========================================
function CursorSparkleTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let lastX = -100;
    let lastY = -100;
    let isIdle = true;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const goldPalette = [
      { r: 242, g: 223, b: 162 }, // Gold Light #F2DFA2
      { r: 201, g: 162, b: 77 },  // Gold #C9A24D
      { r: 255, g: 245, b: 210 }  // Soft Ivory Gold
    ];

    const addSparkle = (x, y) => {
      const color = goldPalette[Math.floor(Math.random() * goldPalette.length)];
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.4 + 0.4;

      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.15,
        size: Math.random() * 1.8 + 1.0,
        r: color.r,
        g: color.g,
        b: color.b,
        alpha: 1.0,
        decay: Math.random() * 0.05 + 0.03,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.15
      });

      if (particles.length > 35) {
        particles.shift();
      }
    };

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist > 4) {
        addSparkle(x, y);
        if (Math.random() > 0.4) addSparkle(x, y);
        lastX = x;
        lastY = y;
      }

      if (isIdle) {
        isIdle = false;
        loop();
      }
    };

    const drawSparkleStar = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      // Delicate 4-point golden sparkle star
      ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${p.alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 2);
      ctx.lineTo(p.size * 0.5, -p.size * 0.5);
      ctx.lineTo(p.size * 2, 0);
      ctx.lineTo(p.size * 0.5, p.size * 0.5);
      ctx.lineTo(0, p.size * 2);
      ctx.lineTo(-p.size * 0.5, p.size * 0.5);
      ctx.lineTo(-p.size * 2, 0);
      ctx.lineTo(-p.size * 0.5, -p.size * 0.5);
      ctx.closePath();
      ctx.fill();

      // Soft white core glow dot
      ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.9})`;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.rotation += p.rotSpeed;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
        } else {
          drawSparkleStar(p);
        }
      }

      if (particles.length > 0) {
        animationFrameId = requestAnimationFrame(loop);
      } else {
        isIdle = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[99999] hidden lg:block"
    />
  );
}

// ==========================================
// GLOBALLY ACCESSIBLE LOCATIONS ARRAY
// ==========================================
const LOCATIONS = [
  {
    id: "dubai",
    flag: "🇦🇪",
    x: 588,
    y: 210,
    color: "#ffffff", // White
    mapLabel: "Dubai",
    dx: 0,
    dy: 18,
    anchor: "middle"
  },
  {
    id: "uk",
    flag: "🇬🇧",
    x: 465,
    y: 105,
    color: "#7E1C2C", // Burgundy
    mapLabel: "UK",
    dx: -16,
    dy: -6,
    anchor: "end"
  },
  {
    id: "netherlands",
    flag: "🇳🇱",
    x: 480,
    y: 92,
    color: "#7E1C2C", // Burgundy
    mapLabel: "Netherlands",
    dx: 16,
    dy: -8,
    anchor: "start"
  },
  {
    id: "switzerland",
    flag: "🇨🇭",
    x: 490,
    y: 114,
    color: "#7E1C2C", // Burgundy
    mapLabel: "Switzerland",
    dx: 16,
    dy: 10,
    anchor: "start"
  },
  {
    id: "india",
    flag: "🇮🇳",
    x: 662,
    y: 198,
    color: "#7E1C2C", // Burgundy
    mapLabel: "India",
    dx: 16,
    dy: 4,
    anchor: "start"
  },
  {
    id: "singapore",
    flag: "🇸🇬",
    x: 758,
    y: 252,
    color: "#7E1C2C", // Burgundy
    mapLabel: "Singapore",
    dx: 0,
    dy: 18,
    anchor: "middle"
  },
  {
    id: "malaysia",
    flag: "🇲🇾",
    x: 750,
    y: 236,
    color: "#7E1C2C", // Burgundy
    mapLabel: "Malaysia",
    dx: 16,
    dy: 4,
    anchor: "start"
  }
];

// ==========================================
// PREMIUM GLOBAL PRESENCE DASHBOARD COMPONENT
// ==========================================
function GlobalPresenceDashboard({ hoveredLocationId, setHoveredLocationId }) {
  const canvasRef = useRef(null);

  const LANDMASSES = [
    // North America
    { cx: 12, cy: 18, rx: 6, ry: 4 },
    { cx: 22, cy: 15, rx: 8, ry: 6 },
    { cx: 38, cy: 12, rx: 5, ry: 6 },
    { cx: 17, cy: 26, rx: 6, ry: 5 },
    { cx: 25, cy: 26, rx: 6, ry: 5 },
    { cx: 22, cy: 33, rx: 7, ry: 5 },
    { cx: 26, cy: 31, rx: 3, ry: 4 }, // East Coast (New York)
    { cx: 18, cy: 41, rx: 4, ry: 5 },
    { cx: 24, cy: 47, rx: 1.5, ry: 3 },
    // South America
    { cx: 31, cy: 56, rx: 4, ry: 6 },
    { cx: 37, cy: 59, rx: 7, ry: 8 },
    { cx: 33, cy: 68, rx: 5, ry: 7 },
    { cx: 31, cy: 78, rx: 2.5, ry: 9 },
    // Europe
    { cx: 50, cy: 14, rx: 3, ry: 6 },
    { cx: 46.5, cy: 21, rx: 2.2, ry: 3 }, // UK & Ireland
    { cx: 48, cy: 18.5, rx: 2, ry: 2 },   // Netherlands / NW Europe
    { cx: 49, cy: 22.8, rx: 2.5, ry: 2.5 }, // Switzerland & Central Europe
    { cx: 54, cy: 21, rx: 6, ry: 6 },
    // Africa
    { cx: 50, cy: 40, rx: 8, ry: 6 },
    { cx: 44, cy: 46, rx: 5, ry: 5 },
    { cx: 53, cy: 52, rx: 5, ry: 6 },
    { cx: 58, cy: 48, rx: 4, ry: 5 },
    { cx: 54, cy: 65, rx: 4.5, ry: 8 },
    { cx: 60, cy: 66, rx: 1.5, ry: 4.5 },
    // Middle East
    { cx: 58.8, cy: 42, rx: 4, ry: 4.5 }, // Arabian Peninsula (Dubai / UAE)
    { cx: 57, cy: 33, rx: 3.5, ry: 3 },
    { cx: 62, cy: 35, rx: 4, ry: 3.5 },
    // Asia
    { cx: 72, cy: 16, rx: 15, ry: 7 },
    { cx: 70, cy: 24, rx: 10, ry: 5 },
    { cx: 74, cy: 30, rx: 8, ry: 6 },
    { cx: 66.2, cy: 39.6, rx: 4.5, ry: 5 }, // India Subcontinent (Mumbai)
    { cx: 75, cy: 47.2, rx: 3.5, ry: 4.5 }, // Southeast Asia / Malaysia
    { cx: 75.8, cy: 50.4, rx: 1.5, ry: 1.5 }, // Singapore
    { cx: 84.5, cy: 30, rx: 1.8, ry: 5 },
    { cx: 78, cy: 54, rx: 5, ry: 3.5 },
    // Australia & Oceania
    { cx: 84, cy: 70, rx: 7, ry: 6 },
    { cx: 86, cy: 74, rx: 3.5, ry: 3.5 },
    { cx: 91, cy: 79, rx: 1.5, ry: 4 },
    // Antarctica
    { cx: 50, cy: 92, rx: 45, ry: 4 }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    canvas.width = 1000;
    canvas.height = 500;

    const grid = [];
    const cols = 125;
    const rows = 60;

    // Generate grid state
    for (let r = 0; r < rows; r++) {
      grid[r] = [];
      for (let c = 0; c < cols; c++) {
        const offset = (r % 2 === 0) ? 0 : 0.5;
        const xPct = (c + offset) / cols;
        const yPct = r / rows;

        let isLand = false;
        for (const lm of LANDMASSES) {
          const dx = (xPct * 100 - lm.cx) / lm.rx;
          const dy = (yPct * 100 - lm.cy) / lm.ry;
          if (dx * dx + dy * dy <= 1) {
            isLand = true;
            break;
          }
        }
        grid[r][c] = isLand;
      }
    }

    const points = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c]) {
          const offset = (r % 2 === 0) ? 0 : 0.5;
          
          // Border detection: check if neighbor is water
          const isBorder = (
            r === 0 || r === rows - 1 || c === 0 || c === cols - 1 ||
            !grid[r - 1][c] || !grid[r + 1][c] || !grid[r][c - 1] || !grid[r][c + 1]
          );

          points.push({
            x: ((c + offset) / cols) * 1000,
            y: (r / rows) * 500,
            opacity: Math.random() * 0.45 + 0.55,
            isBorder
          });
        }
      }
    }

    const borderPoints = points.filter(p => p.isBorder);

    const bgParticles = [];
    for (let i = 0; i < 35; i++) {
      bgParticles.push({
        x: Math.random() * 1000,
        y: Math.random() * 500,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        size: Math.random() * 1.5 + 0.6,
        opacity: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
        speed: 0.001 + Math.random() * 0.002
      });
    }

    let start = null;
    const render = (time) => {
      if (!start) start = time;
      const elapsed = time - start;

      // Rich deep dark burgundy background gradient to make map points & connections pop
      const bgGrad = ctx.createRadialGradient(500, 250, 60, 500, 250, 550);
      bgGrad.addColorStop(0, "#2B040B");
      bgGrad.addColorStop(0.7, "#1A0206");
      bgGrad.addColorStop(1, "#100103");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1000, 500);

      // Drifting background stars
      bgParticles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = 1000;
        if (p.x > 1000) p.x = 0;
        if (p.y < 0) p.y = 500;
        if (p.y > 500) p.y = 0;

        const pulseOpacity = p.opacity * (0.35 + 0.65 * Math.sin(elapsed * p.speed + p.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${pulseOpacity})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });

      // Breathing world map
      const mapBreath = Math.sin(elapsed * 0.001) * 0.15 + 0.7;
      
      // Draw dark golden honeycomb wireframe cells
      ctx.lineWidth = 0.6;
      points.forEach(p => {
        ctx.strokeStyle = `rgba(180, 140, 55, ${p.opacity * mapBreath * 0.45})`;
        ctx.beginPath();
        const rad = 4.9; // radius to form a continuous tiling
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI) / 3;
          const x = p.x + rad * Math.cos(angle);
          const y = p.y + rad * Math.sin(angle);
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.closePath();
        ctx.stroke();
      });

      // Pass 1: Draw deep dark border contrast outline
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = `rgba(15, 2, 4, 0.95)`;
      ctx.beginPath();
      for (let i = 0; i < borderPoints.length; i++) {
        const p1 = borderPoints[i];
        for (let j = i + 1; j < borderPoints.length; j++) {
          const p2 = borderPoints[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          if (dx * dx + dy * dy < 135) {
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
          }
        }
      }
      ctx.stroke();

      // Pass 2: Draw rich dark golden continent borders defining shapes clearly
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = `rgba(201, 162, 77, ${mapBreath * 0.95})`;
      ctx.stroke();



      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const getControlPoint = (x1, y1, x2, y2) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    return { x: mx, y: my - dist * 0.14 };
  };

  const getCurvePath = (x1, y1, x2, y2) => {
    const cp = getControlPoint(x1, y1, x2, y2);
    return `M ${x1} ${y1} Q ${cp.x} ${cp.y} ${x2} ${y2}`;
  };

  const dbX = 580;
  const dbY = 210;

  const getPulseDuration = (id) => {
    switch (id) {
      case "uk": return "3.8s";
      case "netherlands": return "4.6s";
      case "switzerland": return "4.2s";
      case "india": return "3.4s";
      case "singapore": return "4.8s";
      case "malaysia": return "4.0s";
      default: return "4s";
    }
  };

  return (
    <div className="relative w-full aspect-[2/1] min-h-[220px] sm:min-h-[360px] lg:min-h-[480px] select-none overflow-hidden rounded-2xl sm:rounded-3xl bg-[#100103]">
      {/* Background Canvas */}
      <canvas
        key="burgundy-canvas"
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-10 opacity-90"
      />

      {/* SVG Overlay */}
      <svg
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full z-20 pointer-events-none"
      >
        <defs>
          <filter id="glow-gold" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-burgundy" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>



        {/* Neon curved connections from Dubai */}
        {LOCATIONS.filter(l => l.id !== "dubai").map(loc => {
          const curveD = getCurvePath(dbX, dbY, loc.x, loc.y);
          const isHighlighted = hoveredLocationId === loc.id;
          const isAnyHovered = hoveredLocationId !== null;
          
          let strokeOpacity = 0.85;
          if (isAnyHovered) {
            strokeOpacity = isHighlighted ? 1.0 : 0.25;
          }

          const lineColor = isHighlighted ? "#FFD700" : "#C9A24D";

          return (
            <g key={`connection-${loc.id}`}>
              <path
                id={`path-${loc.id}`}
                d={curveD}
                fill="none"
                stroke="transparent"
              />

              {/* Dark Under-stroke for heavy line contrast & darkness */}
              <path
                d={curveD}
                fill="none"
                stroke="#150204"
                strokeWidth={isHighlighted ? 5.5 : 4.0}
                opacity={strokeOpacity * 0.9}
              />

              {/* Main Visible Bolder Curved Line */}
              <path
                d={curveD}
                fill="none"
                stroke={lineColor}
                strokeWidth={isHighlighted ? 3.2 : 2.2}
                opacity={strokeOpacity}
                filter={isHighlighted ? `url(#glow-gold)` : undefined}
                className="draw-path transition-all duration-300"
              />

              {/* Bigger Animated Moving Dots traveling from Dubai */}
              <g opacity={isAnyHovered && !isHighlighted ? 0.3 : 1}>
                {/* Moving Dot Glow Circle */}
                <circle
                  r={isHighlighted ? 8.5 : 5.8}
                  fill="#FFD700"
                  filter="url(#glow-gold)"
                >
                  <animateMotion
                    dur={getPulseDuration(loc.id)}
                    repeatCount="indefinite"
                  >
                    <mpath href={`#path-${loc.id}`} />
                  </animateMotion>
                </circle>

                {/* Moving Dot Bright Core */}
                <circle
                  r={isHighlighted ? 4.5 : 3.0}
                  fill="#FFFFFF"
                >
                  <animateMotion
                    dur={getPulseDuration(loc.id)}
                    repeatCount="indefinite"
                  >
                    <mpath href={`#path-${loc.id}`} />
                  </animateMotion>
                </circle>
              </g>
            </g>
          );
        })}





        {/* Location Markers */}
        {LOCATIONS.map((loc) => {
          const isHighlighted = hoveredLocationId === loc.id;
          const isAnyHovered = hoveredLocationId !== null;
          
          let opacity = 1.0;
          if (isAnyHovered && !isHighlighted) {
            opacity = 0.25;
          }

          const filterName = loc.id === "dubai" ? "glow-gold" : "glow-burgundy";

          return (
            <g
              key={`marker-${loc.id}`}
              className="pointer-events-auto cursor-pointer"
              opacity={opacity}
            >
              <circle
                cx={loc.x}
                cy={loc.y}
                r={isHighlighted ? 18 : 12}
                fill="transparent"
                onMouseEnter={() => setHoveredLocationId(loc.id)}
                onMouseLeave={() => setHoveredLocationId(null)}
              />

              <circle
                cx={loc.x}
                cy={loc.y}
                r={isHighlighted ? 7.5 : 4.8}
                fill={loc.color}
                filter={`url(#${filterName})`}
                className="marker-glow transition-all duration-300"
                style={{ '--marker-color': loc.color }}
              />

              <circle
                cx={loc.x}
                cy={loc.y}
                r={isHighlighted ? 2.5 : 1.5}
                fill="#ffffff"
                className="transition-all duration-300"
              />

              {/* Inline Pointer Location Label */}
              <text
                x={loc.x + loc.dx}
                y={loc.y + loc.dy}
                textAnchor={loc.anchor}
                className={`font-sans text-[13px] font-extrabold tracking-wide pointer-events-none transition-all duration-300 drop-shadow-[0_2px_5px_rgba(0,0,0,0.98)] ${
                  isHighlighted ? 'fill-[#FFD700]' : 'fill-white'
                }`}
              >
                {loc.flag} {loc.mapLabel}
              </text>
            </g>
          );
        })}
      </svg>



      {/* Premium Glass Tooltip showing only exact location name */}
      {hoveredLocationId && (
        (() => {
          const loc = LOCATIONS.find(l => l.id === hoveredLocationId);
          if (!loc) return null;
          return (
            <div
              className="absolute glass-tooltip px-3 py-2 z-50 text-left pointer-events-none shadow-lg"
              style={{
                left: `${(loc.x / 10).toFixed(1)}%`,
                top: `${(loc.y / 5).toFixed(1)}%`,
              }}
            >
              <div className="flex items-center gap-2">
                <span className="text-base">{loc.flag}</span>
                <span className="font-serif text-xs font-bold text-white tracking-wide uppercase">{loc.mapLabel}</span>
              </div>
            </div>
          );
        })()
      )}

      {/* Mobile Location Quick Selector Chips */}
      <div className="absolute bottom-2 left-2 right-2 flex sm:hidden overflow-x-auto gap-1.5 p-2 bg-[#120003]/90 backdrop-blur-md rounded-xl border border-gold/20 z-30 pointer-events-auto scrollbar-none">
        {LOCATIONS.map(loc => (
          <button
            key={`mobile-chip-${loc.id}`}
            onClick={() => setHoveredLocationId(hoveredLocationId === loc.id ? null : loc.id)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-sans font-semibold whitespace-nowrap transition-all duration-200 border ${
              hoveredLocationId === loc.id
                ? 'bg-gold text-burgundy-dark border-gold shadow-md'
                : 'bg-white/10 text-white/80 border-white/10'
            }`}
          >
            <span>{loc.flag}</span>
            <span>{loc.mapLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}


export default function App() {
  // ==========================================
  // STATE MANAGEMENT
  // ==========================================
  const [isLoading] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isTestimonialHovered, setIsTestimonialHovered] = useState(false);
  const [formStatus, setFormStatus] = useState({ loading: false, submitted: false, error: '', whatsappUrl: '', mailtoUrl: '' });
  const [activeNavSection, setActiveNavSection] = useState('home');
  const [selectedJob, setSelectedJob] = useState(null);
  const [careerFormStatus, setCareerFormStatus] = useState({ loading: false, error: '', handoff: null });
  const careerSubmittingRef = useRef(false);
  const [hoveredLocationId, setHoveredLocationId] = useState(null);
  const [formPopup, setFormPopup] = useState(null);
  const popupTimerRef = useRef(null);

  const showFormPopup = (popup) => {
    if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    setFormPopup(popup);
    popupTimerRef.current = setTimeout(() => {
      setFormPopup(null);
    }, 7000);
  };

  useEffect(() => {
    return () => {
      if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    };
  }, []);

  // Chatbot AI widget states
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [chatbotMessages, setChatbotMessages] = useState([]);
  const [chatbotInput, setChatbotInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatbotMessages, isAiTyping]);

  // Testimonial Autoplay Ref
  const autoplayRef = useRef(null);

  // Testimonials data
  const testimonials = [
    {
      heading: "Career Transformation",
      text: "My time at Beever Academy redefined my career path. The industry-focused training and hands-on projects allowed me to transition into high-end finance seamlessly.",
      name: "Victoria Kincaid",
      meta: "Investment Banking Associate",
      rating: 5,
      initials: "VK"
    },
    {
      heading: "Professional Growth",
      text: "The mentorship and expert guidance here helped me build both technical depth and leadership confidence. The network of industry leaders is unmatched.",
      name: "Charles Harrison",
      meta: "Senior Tech Consultant",
      rating: 5,
      initials: "CH"
    },
    {
      heading: "Industry Success",
      text: "Thanks to the real-world insights shared by specialists, I was able to solve critical challenges at my startup from day one. Truly career-ready skills.",
      name: "Aravind Sharma",
      meta: "Co-Founder, Fintech Solutions",
      rating: 5,
      initials: "AS"
    }
  ];

  // ==========================================
  // EFFECT HOOKS
  // ==========================================

  // Hash Change SPA Routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '' || hash === '#/' || hash === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const id = hash.substring(1);
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run once initially

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Mobile Menu Body Scroll Lock
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [mobileMenuOpen]);

  // Initialize Lenis Inertia Smooth Scroll (Ultra Smooth Scroll Movement Up & Down)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    let rafId;
    function updateRaf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(updateRaf);
    }
    rafId = requestAnimationFrame(updateRaf);

    window.lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.lenis;
    };
  }, []);

  // Smooth Navigation Link Scroll Handling
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (href && href !== '#') {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          if (window.lenis) {
            window.lenis.scrollTo(targetElement, {
              offset: -70,
              duration: 1.2,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
          } else {
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Navbar Scroll Trigger
  useEffect(() => {
    const isScrolledRef = { current: false };
    const activeNavSectionRef = { current: 'home' };

    const handleScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;

      const newIsScrolled = scrollY > 50;
      if (isScrolledRef.current !== newIsScrolled) {
        isScrolledRef.current = newIsScrolled;
        setIsScrolled(newIsScrolled);
      }

      // Track active section for navbar highlighting
      const sections = ['home', 'about', 'programs', 'mentors', 'blog', 'careers', 'contact'];

      for (const sectionId of sections) {
        const current = document.getElementById(sectionId);
        if (current) {
          const sectionHeight = current.offsetHeight;
          const sectionTop = current.offsetTop - 150;
          if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (activeNavSectionRef.current !== sectionId) {
              activeNavSectionRef.current = sectionId;
              setActiveNavSection(sectionId);
            }
            break;
          }
        }
      }
    };

    const throttledScroll = throttle(handleScroll, 100);

    window.addEventListener('scroll', throttledScroll, { passive: true });
    return () => window.removeEventListener('scroll', throttledScroll);
  }, []);

  // GSAP Animations once loader is gone or page changes
  useEffect(() => {
    if (!isLoading) {
      // Clear previous ScrollTriggers to prevent duplicates/errors on page changes
      ScrollTrigger.getAll().forEach(t => t.kill());

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Hero Load Animations
      const heroTl = gsap.timeline();
      if (prefersReducedMotion) {
        heroTl.fromTo('.hero-heading', { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.inOut', overwrite: 'auto' })
          .fromTo('.hero-desc', { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.inOut', overwrite: 'auto' }, '-=0.35')
          .fromTo('.hero-btn', { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power1.inOut', overwrite: 'auto' }, '-=0.35')
          .fromTo('.hero-feature-item', { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power1.inOut', overwrite: 'auto' }, '-=0.35');
      } else {
        heroTl.fromTo('.hero-heading', { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power1.inOut', overwrite: 'auto' })
          .fromTo('.hero-desc', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power1.inOut', overwrite: 'auto' }, '-=0.4')
          .fromTo('.hero-btn', { y: 5, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: 'power1.inOut', overwrite: 'auto' }, '-=0.4')
          .fromTo('.hero-feature-item', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power1.inOut', overwrite: 'auto' }, '-=0.3');

        // Subtle background zoom
        gsap.to('.hero-bg-img', { scale: 1.02, duration: 6, ease: 'power1.inOut' });
      }

      // 2. Inside Gallery Cards & Premium Sweeping Gold Line
      if (document.querySelector('.inside-grid-el')) {
        const insideTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '#blog',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        });

        if (document.querySelector('.inside-sweep-line')) {
          insideTimeline.to('.inside-sweep-line', {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.inOut'
          });
        }

        insideTimeline.fromTo('.inside-card-el',
          { y: prefersReducedMotion ? 0 : 45, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: prefersReducedMotion ? 0.3 : 0.8,
            stagger: prefersReducedMotion ? 0 : 0.08,
            ease: 'power3.out',
            clearProps: 'transform'
          },
          '-=0.4'
        );
      }

      // 5.5. Careers Cards (Slide in towards the left)
      if (document.querySelector('.careers-grid-el')) {
        gsap.fromTo('.career-card-el',
          { x: prefersReducedMotion ? 0 : 80, opacity: 0 },
          {
            scrollTrigger: { trigger: '.careers-grid-el', start: 'top 85%' },
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            overwrite: 'auto'
          }
        );
      }

      // 6. About animations
      if (document.querySelector('.about-grid-el')) {
        gsap.fromTo('.about-img-box-el',
          { x: prefersReducedMotion ? 0 : -30, opacity: 0 },
          {
            scrollTrigger: { trigger: '.about-grid-el', start: 'top 80%', once: true },
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power1.inOut',
            overwrite: 'auto'
          }
        );
        gsap.fromTo('.about-text-el',
          { x: prefersReducedMotion ? 0 : 30, opacity: 0 },
          {
            scrollTrigger: { trigger: '.about-grid-el', start: 'top 80%', once: true },
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power1.inOut',
            overwrite: 'auto'
          }
        );
      }

      // 7. Footer fade-in
      gsap.fromTo('footer',
        { opacity: 0 },
        {
          scrollTrigger: { trigger: 'footer', start: 'top 95%' },
          opacity: 1,
          duration: 0.6,
          ease: 'power1.inOut',
          overwrite: 'auto'
        }
      );

      // Refresh ScrollTrigger after a short delay to ensure correct calculations
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [isLoading]);

  // Testimonials slide autoplay loops
  useEffect(() => {
    if (!isTestimonialHovered) {
      startAutoplay();
    } else {
      clearInterval(autoplayRef.current);
    }
    return () => clearInterval(autoplayRef.current);
  }, [currentTestimonial, isTestimonialHovered]);

  const startAutoplay = () => {
    clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 6000);
  };

  const handleTestimonialNav = (dir) => {
    setCurrentTestimonial(prev => (prev + dir + testimonials.length) % testimonials.length);
  };

  // Form submission handler
  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const formEl = e.target;
    setFormStatus({ loading: true, submitted: false, error: '', whatsappUrl: '', mailtoUrl: '' });

    const name = (formEl.querySelector('#name')?.value || '').trim();
    const phone = (formEl.querySelector('#phone')?.value || '').trim();
    const msg = (formEl.querySelector('#msg')?.value || '').trim();

    if (!name || !phone || !msg) {
      setFormStatus({
        loading: false,
        submitted: false,
        error: 'Please fill in all required fields before submitting.',
        whatsappUrl: '',
        mailtoUrl: ''
      });
      showFormPopup({
        type: 'error',
        title: 'Submission failed',
        message: 'Please fill in your name, phone number, and message.'
      });
      return;
    }

    // Primary WhatsApp number (+971 50 702 1275) & email (info@beeveracademy.com) on the website
    const whatsappNum = "971507021275";
    const formattedMessage = `*New Enquiry - Beever Academy Website*\n\n` +
      `👤 *Name:* ${name}\n` +
      `📱 *Phone:* ${phone}\n` +
      `💬 *Enquiry:* ${msg}\n\n` +
      `_Submitted via Website Enquiry Form_`;

    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(formattedMessage)}`;
    const emailSubject = `New Website Enquiry - ${name}`;
    const emailBody = `New Enquiry - Beever Academy Website\n\nName: ${name}\nPhone: ${phone}\nMessage:\n${msg}`;
    const mailtoUrl = `mailto:info@beeveracademy.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    try {
      // Redirect synchronously inside the click/submit event to avoid browser popup blocking
      const opened = window.open(whatsappUrl, '_blank');
      if (!opened) {
        setFormStatus({
          loading: false,
          submitted: false,
          error: 'Could not redirect automatically (popup blocked). Use the WhatsApp or Email links below.',
          whatsappUrl,
          mailtoUrl
        });
        showFormPopup({
          type: 'error',
          title: 'Submission failed',
          message: 'Your browser blocked the redirect. Please allow popups or use the direct links below.',
          whatsappUrl,
          mailtoUrl
        });
        return;
      }
      opened.opener = null;

      setFormStatus({ loading: false, submitted: true, error: '', whatsappUrl, mailtoUrl });
      formEl.reset();
      showFormPopup({
        type: 'success',
        title: 'Form submitted successfully',
        message: 'Redirected to WhatsApp (+971 50 702 1275). You can also send via email below.',
        whatsappUrl,
        mailtoUrl
      });

      // Simultaneously open and activate Bee Assistant AI
      const initialHasEmoji = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g.test(msg);
      const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setChatbotMessages([
        {
          sender: 'bot',
          text: `Hello ${name}! I am Bee Assistant, the official AI assistant for Beever Academy. 🐝✨\n\nI have logged your enquiry and automatically redirected your details directly to our official WhatsApp (+971 50 702 1275).\n\nWhile our team processes your message, I am right here to assist you instantly!`,
          time: currentTime,
          whatsappUrl
        },
        {
          sender: 'user',
          text: `Name: ${name}\nPhone: ${phone}\nEnquiry: ${msg}`,
          time: currentTime
        }
      ]);
      setIsChatbotOpen(true);
      setIsAiTyping(true);

      setTimeout(() => {
        setIsAiTyping(false);
        let botFollowUpText = `Hi ${name}, based on your message, I would love to answer any questions you have about Beever Academy. Are you looking to learn more about our trading courses, tuition details, mentorship, or campus enrollment?`;
        if (initialHasEmoji) {
          botFollowUpText += " ✨";
        }
        setChatbotMessages(prev => [...prev, {
          sender: 'bot',
          text: botFollowUpText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          whatsappUrl
        }]);
      }, 1500);
    } catch {
      setFormStatus({
        loading: false,
        submitted: false,
        error: 'Something went wrong while redirecting. Please use the WhatsApp or Email links below.',
        whatsappUrl,
        mailtoUrl
      });
      showFormPopup({
        type: 'error',
        title: 'Submission failed',
        message: 'Could not complete form submission. Please try again or use the direct links below.',
        whatsappUrl,
        mailtoUrl
      });
    }
  };

  const handleChatbotSend = (e) => {
    e.preventDefault();
    if (!chatbotInput.trim()) return;

    const userMessage = {
      sender: 'user',
      text: chatbotInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Check if user has ever typed an emoji in the current input or historical log
    const currentHasEmoji = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g.test(chatbotInput);
    const logHasEmoji = chatbotMessages.some(m => m.sender === 'user' && /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g.test(m.text));
    const anyHasEmoji = currentHasEmoji || logHasEmoji;

    setChatbotMessages(prev => [...prev, userMessage]);
    setChatbotInput('');
    setIsAiTyping(true);

    // Simulate Bee Assistant thinking and response
    setTimeout(() => {
      let botResponseText = "";
      const textLower = userMessage.text.toLowerCase();

      const allowedKeywords = [
        'course', 'program', 'fmmta', 'learn', 'syllabus', 'duration', 'time', 'how long',
        'beginner', 'start', 'guide', 'introduction', 'basics', 'trading', 'market',
        'enroll', 'join', 'register', 'apply', 'admission',
        'mentor', 'coach', 'teacher', 'instructor', 'advisor',
        'fee', 'price', 'cost', 'pay', 'tuition',
        'live', 'class', 'session', 'cohort',
        'certif', 'diploma', 'exam',
        'contact', 'number', 'phone', 'address', 'location', 'where', 'office', 'dubai',
        'demo', 'trial', 'whatsapp', 'bee assistant', 'who are you', 'your name'
      ];

      const unrelatedKeywords = [
        'politic', 'government', 'president', 'election', 'movie', 'film', 'actor', 'cinema',
        'sport', 'football', 'soccer', 'cricket', 'basketball', 'olympic', 'coding', 'programming',
        'javascript', 'python', 'react', 'code', 'medical', 'medicine', 'doctor', 'disease',
        'health', 'general knowledge', 'who is', 'what is the capital', 'recipe', 'cooking'
      ];

      const isAllowed = allowedKeywords.some(kw => textLower.includes(kw));
      const isUnrelated = unrelatedKeywords.some(kw => textLower.includes(kw));

      if (isUnrelated || (!isAllowed && textLower.split(' ').length > 4)) {
        botResponseText = "I am Bee Assistant, here to assist specifically with Beever Academy and our financial trading programmes. Feel free to ask about our Foundation, Intermediate, and Advanced programmes, mentorship, or campus location!";
      } else if (textLower.includes('who are you') || textLower.includes('your name') || textLower.includes('bee assistant')) {
        botResponseText = "I am Bee Assistant, the official AI assistant for Beever Academy! 🐝✨ I am here to answer your questions, assist with programme details, and help connect you directly with our team on WhatsApp.";
      } else if (textLower.includes('whatsapp') || textLower.includes('message team')) {
        botResponseText = "You can connect with our team on WhatsApp at +971 50 702 1275. When you submit an enquiry on our website, your details are automatically sent there so our counselors can reach out instantly!";
      } else if (textLower.includes('course') || textLower.includes('program') || textLower.includes('fmmta') || textLower.includes('learn') || textLower.includes('syllabus')) {
        botResponseText = "Beever Academy offers three structured trading programmes: Programme 01 – Foundation (10 Classes, AED 1,850), Programme 02 – Intermediate (15 Classes, AED 5,500), and Programme 03 – Advanced (15 Classes, AED 11,000). All feature practical chart analysis and risk discipline.";
      } else if (textLower.includes('duration') || textLower.includes('how long') || textLower.includes('time')) {
        botResponseText = "Our Foundation programme runs for 10 Classes (1 Hour per class), while both our Intermediate and Advanced programmes span 15 comprehensive classes with hands-on chart practice.";
      } else if (textLower.includes('beginner') || textLower.includes('basics') || textLower.includes('trading') || textLower.includes('market') || textLower.includes('start') || textLower.includes('guide')) {
        botResponseText = "Programme 01 – Foundation is designed specifically for new traders and learners rebuilding core skills. It covers market basics, MT5, TradingView, risk sizing, and guided practice for AED 1,850.";
      } else if (textLower.includes('enroll') || textLower.includes('join') || textLower.includes('register') || textLower.includes('apply') || textLower.includes('admission')) {
        botResponseText = "Enrolment for all three programmes is open. Submit your enquiry form on this page to be connected with our admissions desk on WhatsApp (+971 50 702 1275).";
      } else if (textLower.includes('mentor') || textLower.includes('coach') || textLower.includes('mentorship')) {
        botResponseText = "Mentorship is at the core of Beever Academy. You will receive 1-on-1 feedback sessions, chart reviews, and direct access to experienced market practitioners who guide your learning journey.";
      } else if (textLower.includes('fee') || textLower.includes('price') || textLower.includes('cost') || textLower.includes('pay') || textLower.includes('tuition')) {
        botResponseText = "Programme fees are: Foundation: AED 1,850 (10 classes), Intermediate: AED 5,500 (15 classes), and Advanced: AED 11,000 (15 classes). All include practical chart sessions and materials.";
      } else if (textLower.includes('live') || textLower.includes('class')) {
        botResponseText = "Classes are conducted with dedicated workstations and shared screens on the 49th Floor of Aspin Commercial Tower, Sheikh Zayed Road, Dubai.";
      } else if (textLower.includes('certif')) {
        botResponseText = "Upon completing your programme and practical assessments, you will receive official Beever Academy certification. This institution is approved and permitted by KHDA.";
      } else if (textLower.includes('demo') || textLower.includes('trial')) {
        botResponseText = "Yes, we welcome prospective students to visit our academy on the 49th Floor of Aspin Commercial Tower to explore our classrooms and meet the academic team.";
      } else if (textLower.includes('contact') || textLower.includes('number') || textLower.includes('phone') || textLower.includes('address') || textLower.includes('location') || textLower.includes('where') || textLower.includes('office') || textLower.includes('dubai')) {
        botResponseText = "Beever Academy is located at Office 4904, 49th Floor, Aspin Commercial Tower, Sheikh Zayed Road, Dubai, UAE (Near Financial Centre Metro, Exit 2). Office Hours: 10:00 AM to 8:00 PM. Call +971 4 892 3151 or WhatsApp +971 50 702 1275.";
      } else {
        botResponseText = "I'd be happy to assist you! Would you like me to connect you with our student support team via WhatsApp (+971 50 702 1275) or discuss which programme fits your experience level?";
      }

      if (anyHasEmoji) {
        botResponseText += " ✨";
      }

      setIsAiTyping(false);
      setChatbotMessages(prev => [...prev, {
        sender: 'bot',
        text: botResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        whatsappUrl: "https://wa.me/971507021275"
      }]);
    }, 1200);
  };

  const renderChatbot = () => {
    if (!isChatbotOpen) return null;

    return (
      <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 w-[calc(100vw-1.5rem)] sm:w-[calc(100vw-3rem)] max-w-[390px] h-[min(540px,calc(100dvh-2rem))] sm:h-[min(540px,calc(100dvh-3rem))] max-h-[540px] bg-[#170105] border border-gold/30 rounded-2xl shadow-2xl z-[9999] flex flex-col overflow-hidden font-sans transition-all duration-300 animate-chatbot-slide">
        {/* Chatbot Header */}
        <div className="flex-shrink-0 bg-[#120002] px-4 py-3 sm:px-5 sm:py-4 flex justify-between items-center gap-3 border-b border-gold/15">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] bg-gold-gradient rounded-full flex-shrink-0 relative overflow-hidden flex justify-center items-center p-[2px]">
              <div className="w-full h-full bg-[#170105] rounded-full flex justify-center items-center">
                <Sparkles className="w-5 h-5 text-gold animate-pulse" />
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-[#170105] animate-pulse"></span>
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-semibold text-white font-serif tracking-wider flex items-center gap-1.5 whitespace-nowrap">
                BEE ASSISTANT <span className="text-[9px] px-1.5 py-0.5 rounded bg-gold/15 text-gold-light border border-gold/25 font-sans font-bold">AI</span>
              </p>
              <p className="text-[10px] text-white/50 tracking-wider truncate">Official AI Assistant</p>
            </div>
          </div>
          <button
            onClick={() => setIsChatbotOpen(false)}
            className="flex-shrink-0 text-white/70 hover:text-gold cursor-pointer transition-colors duration-200 p-1"
            aria-label="Close Chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 min-h-0 p-3 sm:p-4 overflow-y-auto overflow-x-hidden bg-[#1f0208] flex flex-col gap-4 scrollbar-thin">
          {chatbotMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col max-w-[88%] sm:max-w-[82%] min-w-0 ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                }`}
            >
              <div
                className={`p-3 sm:p-3.5 rounded-2xl text-[12px] leading-relaxed whitespace-pre-line break-words text-left shadow-md max-w-full ${msg.sender === 'user'
                    ? 'bg-gold-gradient text-burgundy-dark font-semibold rounded-tr-none'
                    : 'bg-[#29050d] border border-gold/10 text-white rounded-tl-none'
                  }`}
              >
                {msg.text}

                {/* Direct escalation buttons for WhatsApp & Phone */}
                {msg.sender === 'bot' && (
                  <div className="mt-3 pt-2.5 border-t border-gold/15 flex flex-wrap gap-2">
                    <a
                      href={msg.whatsappUrl || "https://wa.me/971507021275"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider bg-[#25D366] hover:bg-[#20ba5a] text-white px-3 py-1.5 rounded-lg hover:scale-105 transition-all duration-200 shadow-sm"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Send via WhatsApp
                    </a>
                    <a
                      href="tel:+97148923151"
                      className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider gold-gradient-bg text-burgundy-dark px-3 py-1.5 rounded-lg hover:scale-105 transition-all duration-200"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call Us
                    </a>
                  </div>
                )}
              </div>
              <span className="text-[9px] text-white/30 mt-1 px-1">
                {msg.time}
              </span>
            </div>
          ))}

          {/* AI Typing Animation Bubble */}
          {isAiTyping && (
            <div className="flex flex-col items-start self-start max-w-[88%] sm:max-w-[82%]">
              <div className="flex gap-1.5 items-center bg-[#29050d] border border-gold/10 p-4 rounded-2xl rounded-tl-none shadow-md">
                <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
              <span className="text-[8px] text-white/30 mt-1 px-1 tracking-wider uppercase">Bee Assistant is formulating response...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Chat Input Form */}
        <form onSubmit={handleChatbotSend} className="flex-shrink-0 p-2.5 sm:p-3 bg-[#120002] border-t border-gold/10 flex gap-2 items-center">
          <input
            type="text"
            value={chatbotInput}
            onChange={(e) => setChatbotInput(e.target.value)}
            placeholder="Ask Bee Assistant a question..."
            className="flex-1 min-w-0 text-xs p-3 sm:p-3.5 border border-gold/15 bg-[#1a0206] text-white placeholder-white/40 rounded-xl focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all duration-200"
          />
          <button
            type="submit"
            className="flex-shrink-0 w-[42px] h-[42px] bg-gold-gradient text-burgundy-dark flex justify-center items-center rounded-xl cursor-pointer hover:scale-105 transition-all duration-200 shadow-md font-bold"
            aria-label="Send Message"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>
    );
  };

  // ==========================================
  // SECTION RENDER FUNCTIONS
  // ==========================================

  const renderHero = () => (
    <section id="home" className="relative min-h-screen bg-[#1a0206] flex flex-col justify-between overflow-hidden pt-32 pb-6 text-white">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="hero-bg-img absolute top-24 md:top-28 inset-x-0 bottom-0 bg-cover bg-[position:75%_15%] md:bg-cover bg-no-repeat opacity-95 scale-100 z-0"
          style={{ backgroundImage: `url(${homeImg})`, filter: 'brightness(0.70) contrast(1.12) saturate(1.18)' }}
        ></div>
        {/* Darker burgundy gradient with a subtle fade on the left */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a0206_0%,rgba(26,2,6,0.8)_15%,rgba(26,2,6,0.15)_35%,transparent_60%)] z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0206] via-transparent to-[#1a0206]/20 z-10"></div>
      </div>

      {/* Main Copy Area */}
      <div className="relative w-full px-4 sm:px-6 md:px-10 z-20 flex-grow flex flex-col justify-center">
        <div className="max-w-[700px] text-left mt-6 md:mt-12">
          <h1 className="hero-heading text-5xl md:text-7xl lg:text-[76px] font-serif leading-[1.1] mb-8 font-medium">
            LEARN TODAY,<br />
            <span className="text-white font-bold">LEAD TOMORROW.</span>
          </h1>
          <p className="hero-desc text-base md:text-lg font-light text-text-light/90 mb-10 max-w-[580px] leading-relaxed">
            Dubai's KHDA-permitted academy for trading and financial market education. Practical chart analysis, structured courses and risk discipline on Sheikh Zayed Road.
          </p>
          <div className="flex flex-wrap gap-5">
            <a href="#programs" className="hero-btn btn btn-gold gold-gradient-bg text-burgundy-dark px-8 py-4 font-semibold uppercase tracking-widest shadow-lg hover:shadow-xl hover:-translate-y-[2px] transition-all duration-300 flex items-center gap-2">
              <span>Start Your Journey</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="hero-btn btn border border-gold/40 text-gold-light hover:bg-white/5 px-8 py-4 font-semibold uppercase tracking-widest hover:-translate-y-[2px] transition-all duration-300 flex items-center gap-2">
              <svg className="w-4.5 h-4.5 text-gold-light" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Book a Consultation</span>
            </a>
          </div>
          <div className="hero-schedule-info mt-8 overflow-hidden flex items-center gap-3 text-sm md:text-base font-sans tracking-wide text-white/80 w-full">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse flex-shrink-0"></span>
            <div className="overflow-hidden w-full relative">
              <div className="animate-marquee whitespace-nowrap flex">
                <span className="flex-shrink-0 pr-8">Your Learning Never Stops <span className="text-gold mx-2">•</span> Beever Academy is Open 7 Days a Week <span className="text-gold mx-2">•</span> 10:00 AM – 8:00 PM <span className="text-gold mx-4">•</span></span>
                <span className="flex-shrink-0 pr-8">Your Learning Never Stops <span className="text-gold mx-2">•</span> Beever Academy is Open 7 Days a Week <span className="text-gold mx-2">•</span> 10:00 AM – 8:00 PM <span className="text-gold mx-4">•</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Features Row & Scroll Indicator */}
      <div className="relative z-20 w-full px-4 sm:px-6 md:px-10 mt-auto pt-6 flex flex-col gap-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 border-t border-white/10 text-left">
          {/* Feature 1 */}
          <div className="hero-feature-item flex gap-4 items-start">
            <div className="p-2.5 bg-white/5 rounded-lg border border-gold/20 text-gold flex-shrink-0">
              <MapPin className="w-5 h-5 text-gold" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-serif text-sm font-bold text-gold uppercase tracking-wider mb-1">Dubai Based</p>
              <p className="text-xs text-white/70 leading-relaxed">Located in the heart of Dubai's business district.</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="hero-feature-item flex gap-4 items-start">
            <div className="p-2.5 bg-white/5 rounded-lg border border-gold/20 text-gold flex-shrink-0">
              <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L2 8h20L12 3zM4 10h2v10H4V10zm5 0h2v10H9V10zm6 0h2v10h-2V10zm5 0h2v10h-2V10zM2 21h20" />
              </svg>
            </div>
            <div>
              <p className="font-serif text-sm font-bold text-gold uppercase tracking-wider mb-1">Modern Environment</p>
              <p className="text-xs text-white/70 leading-relaxed">State-of-the-art classrooms for focused learning.</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="hero-feature-item flex gap-4 items-start">
            <div className="p-2.5 bg-white/5 rounded-lg border border-gold/20 text-gold flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-gold" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-serif text-sm font-bold text-gold uppercase tracking-wider mb-1">Industry Focused</p>
              <p className="text-xs text-white/70 leading-relaxed">Practical training aligned with real market needs.</p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="hero-feature-item flex gap-4 items-start">
            <div className="p-2.5 bg-white/5 rounded-lg border border-gold/20 text-gold flex-shrink-0">
              <Users className="w-5 h-5 text-gold" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-serif text-sm font-bold text-gold uppercase tracking-wider mb-1">Community Driven</p>
              <p className="text-xs text-white/70 leading-relaxed">Learn, grow and network with like-minded people.</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center pt-2">
          <a href="#about" className="inline-flex flex-col items-center gap-2 cursor-pointer" aria-label="Scroll Down">
            <span className="w-[20px] h-[34px] border border-white/40 rounded-[10px] relative block">
              <span className="w-[3px] h-[6px] bg-gold rounded-[1px] absolute top-1.5 left-1/2 -translate-x-1/2 animate-mouse-scroll"></span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-semibold">Scroll to Explore</span>
          </a>
        </div>
      </div>
    </section>
  );

  const renderTwoSchools = () => {
    const tradingTags = [
      "Gold · XAUUSD",
      "Nasdaq · US100",
      "Forex",
      "MT5 & TradingView",
      "Risk Discipline"
    ];

    return (
      <section
        id="schools"
        aria-labelledby="schools-heading"
        className="py-14 sm:py-20 bg-[#FCF5E9] relative overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 relative z-10 text-left">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-3.5">
            <span className="w-8 h-[2px] bg-[#9E1432] flex-shrink-0"></span>
            <span className="font-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C122D]">
              ONE ACADEMY · TWO FUTURES
            </span>
          </div>

          {/* Bold Two-Line Heading */}
          <h2
            id="schools-heading"
            className="font-sans font-black uppercase tracking-[-0.02em] leading-[1.02] text-3xl sm:text-5xl md:text-[52px] text-[#3A0712] mb-4"
          >
            TRADE THE MARKETS.
            <br />
            BUILD WITH <span className="text-[#B81335]">AI &amp; WEB3.</span>
          </h2>

          {/* Subtitle */}
          <p className="font-sans text-xs sm:text-sm md:text-[15px] text-charcoal/75 max-w-[680px] leading-relaxed mb-8 sm:mb-10">
            Beever Academy is home to two specialised schools under one roof on Sheikh Zayed Road. Master financial markets here — or step into the future with our AI &amp; Web3 Academy.
          </p>

          {/* Two Asymmetric School Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Left Card: School 01 - Financial Markets */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#23030A] via-[#170105] to-[#0E0002] border border-gold/20 p-7 sm:p-9 shadow-[0_18px_40px_-14px_rgba(23,1,5,0.45)] hover:border-gold/45 transition-all duration-300 flex flex-col justify-between">
              <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gold/10 blur-3xl"></div>

              <div className="relative z-10">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 text-white/90 font-sans text-[10px] font-bold uppercase tracking-[0.16em] mb-5">
                  SCHOOL 01 · FINANCIAL MARKETS
                </span>

                <h3 className="font-sans font-black uppercase tracking-[-0.015em] leading-[1.04] text-2xl sm:text-4xl text-white mb-4">
                  BEEVER TRADING <span className="text-[#E9C15A]">ACADEMY</span>
                </h3>

                <p className="font-sans text-xs sm:text-[14px] text-white/80 leading-relaxed max-w-[520px] mb-6">
                  Structured trading education from first candle to advanced analysis — ICT &amp; Smart Money Concepts, MSNR, multi-timeframe entry models and disciplined risk management, taught with live chart practice.
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {tradingTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-white/85 font-sans text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <a
                  href="#contact"
                  className="gold-gradient-bg inline-flex items-center gap-2 px-6 py-3 rounded-full text-[#1A0206] font-sans text-xs sm:text-[13px] font-bold tracking-wide shadow-lg hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Connect with Us</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Card: School 02 - Beever AI.Web3 Academy */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6A081E] via-[#4B0414] to-[#240209] border border-gold/25 p-7 sm:p-9 shadow-[0_18px_40px_-14px_rgba(75,4,20,0.45)] hover:border-gold/50 transition-all duration-300 flex flex-col justify-between group">
              {/* Decorative Glowing AI & Web3 Neural Orb Graphic */}
              <div className="pointer-events-none absolute -bottom-10 -right-10 w-64 h-64 sm:w-72 sm:h-72 opacity-80 group-hover:scale-105 transition-transform duration-700">
                <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-gold/25 via-[#F2DFA2]/15 to-transparent blur-2xl"></div>
                <svg viewBox="0 0 260 260" fill="none" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="ai-orb-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.9" />
                      <stop offset="35%" stopColor="#E9C15A" stopOpacity="0.45" />
                      <stop offset="70%" stopColor="#A67E2D" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#4B0414" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="150" cy="150" r="95" fill="url(#ai-orb-glow)" />
                  <circle cx="150" cy="150" r="76" stroke="#F2DFA2" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
                  <ellipse cx="150" cy="150" rx="88" ry="34" transform="rotate(-22 150 150)" stroke="#E9C15A" strokeOpacity="0.5" strokeWidth="1.2" />
                  <ellipse cx="150" cy="150" rx="88" ry="34" transform="rotate(34 150 150)" stroke="#F2DFA2" strokeOpacity="0.35" strokeWidth="1" />
                  <ellipse cx="150" cy="150" rx="48" ry="78" transform="rotate(-12 150 150)" stroke="#C9A24D" strokeOpacity="0.35" strokeWidth="0.9" />
                  <g stroke="#F2DFA2" strokeOpacity="0.4" strokeWidth="0.8">
                    <line x1="150" y1="150" x2="108" y2="112" />
                    <line x1="150" y1="150" x2="196" y2="118" />
                    <line x1="150" y1="150" x2="188" y2="188" />
                    <line x1="150" y1="150" x2="114" y2="184" />
                    <line x1="108" y1="112" x2="196" y2="118" />
                    <line x1="196" y1="118" x2="188" y2="188" />
                    <line x1="114" y1="184" x2="188" y2="188" />
                    <line x1="108" y1="112" x2="114" y2="184" />
                  </g>
                  <g fill="#FFF5D6">
                    <circle cx="150" cy="150" r="6" />
                    <circle cx="108" cy="112" r="3.5" fill="#E9C15A" />
                    <circle cx="196" cy="118" r="4" fill="#F2DFA2" />
                    <circle cx="188" cy="188" r="3.5" fill="#E9C15A" />
                    <circle cx="114" cy="184" r="3" fill="#F2DFA2" />
                    <circle cx="218" cy="96" r="2.2" fill="#FFF5D6" fillOpacity="0.7" />
                    <circle cx="88" cy="148" r="2" fill="#E9C15A" fillOpacity="0.75" />
                  </g>
                </svg>
              </div>

              <div className="relative z-10">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/25 bg-white/10 text-white font-sans text-[10px] font-bold uppercase tracking-[0.16em] mb-5">
                  SCHOOL 02 · NEW
                </span>

                <h3 className="font-sans font-black uppercase tracking-[-0.015em] leading-[1.02] text-2xl sm:text-4xl text-white mb-4">
                  BEEVER AI.WEB3
                  <br />
                  ACADEMY
                </h3>

                <p className="font-sans text-xs sm:text-[14px] text-white/85 leading-relaxed max-w-[340px] mb-7">
                  AI foundations, generative AI, AI agents, blockchain, Solidity &amp; DeFi — a full separate website, fully loaded.
                </p>
              </div>

              <div className="relative z-10">
                <a
                  href="https://ai.beeveracademy.com"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#6A081E] font-sans text-xs sm:text-[13px] font-bold tracking-wide shadow-lg hover:bg-gold-light hover:text-[#37060F] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Open AI &amp; Web3 Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const renderAbout = () => (
    <section id="about" className="py-20 md:py-32 bg-ivory">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="about-grid-el grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5 about-img-box-el relative border border-burgundy/10 p-[15px] bg-white shadow-md rounded-2xl">
            <div className="overflow-hidden rounded-xl">
              <img
                src={officeImg}
                alt="Beever Academy Dubai Headquarters"
                className="w-full h-[320px] sm:h-[420px] lg:h-[500px] object-cover rounded-xl transition-transform duration-700 ease-out hover:scale-105"
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
            </div>

            {/* Overlay Glass Card - KHDA Approved */}
            <div className="about-glass-card-el absolute -bottom-8 right-4 lg:-right-8 w-[290px] bg-burgundy-dark/95 backdrop-blur-[12px] border border-gold/40 p-6 shadow-2xl text-white rounded-2xl hidden sm:block">
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="font-sans text-[10px] font-bold text-gold uppercase tracking-wider">Approved & Permitted</span>
                </div>
                <p className="font-serif text-lg text-white mb-1.5 font-bold">KHDA Permitted</p>
                <p className="text-xs text-text-light/90 leading-relaxed">This institution is approved and permitted by KHDA.</p>
                <Sparkles className="absolute -top-[10px] -right-[10px] w-[30px] h-[30px] text-gold/20" />
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 about-text-el text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-burgundy/5 border border-gold/30 mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-dark" />
              <span className="font-sans uppercase text-gold-dark text-[10px] tracking-[0.2em] font-bold">
                About Beever Academy
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-burgundy mb-4 font-bold leading-tight">
              Where Trading Knowledge Meets Practice.
            </h2>
            <div className="w-[80px] h-[2px] bg-gold-gradient mb-6"></div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-8">
              Beever Academy is a Dubai-based training academy focused on trading and financial market education. We connect structured lessons with practical chart analysis to help learners develop market understanding, analytical skills and trading discipline.
            </p>

            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              <div className="bg-white p-6 rounded-2xl border border-burgundy/10 shadow-sm hover:border-gold/40 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold-dark mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-burgundy mb-2">Our Vision</h3>
                <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed">
                  To develop informed, disciplined learners who approach financial markets with clarity and responsibility.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-burgundy/10 shadow-sm hover:border-gold/40 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold-dark mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-burgundy mb-2">Our Mission</h3>
                <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed">
                  To make trading education clear and practical through structured teaching, chart-based learning and a focus on risk management.
                </p>
              </div>
            </div>

            {/* Three Core Learning Principles */}
            <div className="border-t border-burgundy/10 pt-6">
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-gold-dark block mb-4">
                Core Learning Principles
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-burgundy/10 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-burgundy/5 flex items-center justify-center text-gold-dark flex-shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-burgundy leading-snug">Market Understanding</h4>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-burgundy/10 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-burgundy/5 flex items-center justify-center text-gold-dark flex-shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-burgundy leading-snug">Practical Analysis</h4>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-burgundy/10 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-burgundy/5 flex items-center justify-center text-gold-dark flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-burgundy leading-snug">Trading Discipline</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* KHDA Banner notice */}
            <div className="mt-6 flex items-center gap-2.5 text-xs text-text-secondary bg-white border border-gold/25 px-4 py-2.5 rounded-xl shadow-sm">
              <Award className="w-4 h-4 text-gold-dark flex-shrink-0" />
              <span>This institution is approved and permitted by <strong>KHDA</strong>.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const renderGlobalNetwork = () => (
    <section id="global-network" className="py-20 md:py-32 bg-[#170205] text-white relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#120002] via-transparent to-[#120002] pointer-events-none z-10"></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Why Choose Beever Academy */}
          <div className="lg:col-span-5 text-left flex flex-col justify-center">
            <span className="font-sans uppercase text-gold text-[11px] tracking-[0.2em] font-semibold block mb-3 animate-pulse">
              Why Choose Beever Academy
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6 font-bold leading-tight">
              Empowering Your Financial & Leadership Future.
            </h2>
            <div className="w-[80px] h-[2px] bg-gradient-to-r from-burgundy-light to-gold mb-6"></div>
            <p className="text-sm text-white/80 leading-relaxed mb-8 text-justify">
              At <strong>Beever Academy</strong>, we bridge the gap between financial market theory and real-world execution. Founded by industry veterans with over 20 years of combined experience, our academy delivers practical, institutional-grade education designed for long-term career success.
            </p>

            {/* 4 Feature Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-white/5 border border-burgundy-light/30 backdrop-blur-md hover:border-gold/50 transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-3">
                  <Star className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-sm font-bold text-gold mb-1">20+ Years Expertise</h3>
                <p className="text-xs text-white/70 leading-relaxed">Direct mentorship from seasoned market practitioners and strategists.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-burgundy-light/30 backdrop-blur-md hover:border-gold/50 transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-3">
                  <Globe className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-sm font-bold text-gold mb-1">Global Connectivity</h3>
                <p className="text-xs text-white/70 leading-relaxed">Connecting Dubai to major international financial hubs across 7 global markets.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-burgundy-light/30 backdrop-blur-md hover:border-gold/50 transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-3">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-sm font-bold text-gold mb-1">Practical Learning</h3>
                <p className="text-xs text-white/70 leading-relaxed">Hands-on market simulation, live liquidity dynamics, and real analytical tools.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-burgundy-light/30 backdrop-blur-md hover:border-gold/50 transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-sm font-bold text-gold mb-1">Career Growth</h3>
                <p className="text-xs text-white/70 leading-relaxed">Structured advancement and professional networking with top corporate entities.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-burgundy-dark font-sans text-xs uppercase font-bold tracking-wider hover:shadow-lg transition-all duration-300"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <span className="font-serif text-xs italic text-gold/90">"Learn Today. Lead Tomorrow."</span>
            </div>
          </div>

          {/* Right Column: World Map Dashboard */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 text-left">
              <span className="font-sans uppercase text-gold text-[11px] tracking-[0.2em] font-semibold block mb-2">
                Global Connectivity Hub
              </span>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white font-bold tracking-wide mb-2">
                Beever Certification Network
              </h3>
              <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                Connecting Dubai to the world. Charting live knowledge pathways and regulatory synergy across major international financial hubs.
              </p>
            </div>

            <div className="w-full bg-[#140104] border border-burgundy-light/30 rounded-3xl overflow-hidden shadow-2xl relative">
              <GlobalPresenceDashboard
                key="burgundy-dashboard"
                hoveredLocationId={hoveredLocationId}
                setHoveredLocationId={setHoveredLocationId}
              />
            </div>
          </div>

        </div>


      </div>
    </section>
  );

  // ==========================================
  // ADVANCED COURSES "LAUNCHING SOON" ANNOUNCEMENT
  // ==========================================
  const AdvancedLaunchingSoonAnnouncement = () => {
    const [isVisible, setIsVisible] = useState(false);
    const announcementRef = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        },
        { threshold: 0.2 }
      );

      if (announcementRef.current) {
        observer.observe(announcementRef.current);
      }

      return () => observer.disconnect();
    }, []);

    return (
      <div
        ref={announcementRef}
        className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 my-4 border transition-all duration-700 ease-out ${
          isVisible
            ? 'opacity-100 translate-y-0 border-gold/50 shadow-[0_4px_25px_rgba(201,162,77,0.18),0_0_15px_rgba(201,162,77,0.1)] bg-gradient-to-br from-[#2a040a]/8 via-[#2a040a]/4 to-[#c9a24d]/10'
            : 'opacity-0 translate-y-3 border-gold/20 shadow-none bg-ivory/40'
        }`}
      >
        {/* Subtle floating gold particle accents */}
        <span
          className="absolute top-2.5 left-4 w-1.5 h-1.5 rounded-full bg-gold/70 floating-gold-particle pointer-events-none"
          style={{ animationDelay: '0s' }}
        ></span>
        <span
          className="absolute top-5 right-5 w-2 h-2 rounded-full bg-gold/60 floating-gold-particle pointer-events-none"
          style={{ animationDelay: '1.2s' }}
        ></span>
        <span
          className="absolute bottom-2.5 left-1/3 w-1 h-1 rounded-full bg-gold/80 floating-gold-particle pointer-events-none"
          style={{ animationDelay: '2.4s' }}
        ></span>
        <span
          className="absolute bottom-3 right-6 w-1.5 h-1.5 rounded-full bg-gold/50 floating-gold-particle pointer-events-none"
          style={{ animationDelay: '0.8s' }}
        ></span>

        {/* Main Announcement Heading with Reveal & Golden Shimmer */}
        <div className="relative text-center z-10">
          <div className="inline-flex items-center justify-center gap-1.5 mb-1">
            <Sparkles className="w-3 h-3 text-gold-dark opacity-80" />
            <span className="text-[9.5px] font-sans uppercase font-bold tracking-[0.25em] text-gold-dark">
              Exclusive Announcement
            </span>
            <Sparkles className="w-3 h-3 text-gold-dark opacity-80" />
          </div>

          <p
            className={`font-serif text-lg sm:text-xl font-bold tracking-[0.16em] uppercase transition-all duration-700 ease-out ${
              isVisible
                ? 'opacity-100 translate-y-0 text-gold-shimmer'
                : 'opacity-0 translate-y-2 text-burgundy'
            }`}
          >
            LAUNCHING SOON
          </p>

          {/* Thin Gold Line Expanding Outward from Center */}
          <div className="relative py-1.5 flex justify-center">
            <div
              className={`h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-1000 delay-300 ease-out origin-center ${
                isVisible ? 'w-44 sm:w-52 scale-x-100 opacity-100' : 'w-44 sm:w-52 scale-x-0 opacity-0'
              }`}
            ></div>
          </div>

          {/* Supporting Line with Delayed Fade-in */}
          <p
            className={`font-serif italic text-xs text-charcoal/85 leading-relaxed max-w-[280px] mx-auto transition-all duration-700 delay-500 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            “Something extraordinary is on its way. Stay tuned.”
          </p>
        </div>
      </div>
    );
  };

  const renderStrengths = () => {
    const programmes = [
      {
        id: "prog-01",
        number: "PROGRAMME 01",
        title: "FOUNDATION",
        forWhom: "For new traders and learners rebuilding their core skills.",
        duration: "10 Classes – 1 Hour Per Class",
        fee: "AED 1,850",
        badge: "Essential Track",
        topics: [
          "Financial market basics.",
          "MT5, TradingView and economic calendars.",
          "Risk, position sizing and broker selection.",
          "Simple strategy and guided practice."
        ]
      },
      {
        id: "prog-02",
        number: "PROGRAMME 02",
        title: "INTERMEDIATE",
        forWhom: "For traders developing a structured approach to analysis and execution.",
        duration: "15 Classes",
        fee: "AED 5,500",
        badge: "Core Track",
        highlight: true,
        topics: [
          "ICT and Smart Money Concepts.",
          "MSNR and Volume Spread Analysis.",
          "Multi-timeframe analysis and entry models.",
          "Strategy application and execution review."
        ]
      },
      {
        id: "prog-03",
        number: "PROGRAMME 03",
        title: "ADVANCED",
        forWhom: "For experienced learners seeking deeper analysis and risk planning.",
        duration: "15 Classes",
        fee: "AED 11,000",
        badge: "Mastery Level",
        topics: [
          "Market forecasting and scenario planning.",
          "Advanced technical analysis.",
          "Portfolio diversification and risk management.",
          "Technology-supported market analysis."
        ]
      }
    ];

    return (
      <section id="programs" className="py-20 md:py-32 bg-white text-center relative">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="mb-16">
            <span className="font-sans uppercase text-gold-dark text-[11px] tracking-[0.2em] font-semibold block mb-3">
              ACADEMIC CURRICULUM
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-burgundy mb-4 font-bold">
              Our Programmes
            </h2>
            <div className="w-[80px] h-[2px] bg-gold-gradient mx-auto mb-6"></div>
            <p className="text-sm md:text-base text-text-secondary max-w-[850px] mx-auto leading-relaxed text-justify md:text-center">
              Structured courses engineered to advance your trading journey with clarity, practical chart analysis, and strict risk discipline. Select the programme suited to your experience and goals.
            </p>
          </div>

          {/* 3 Premium Course Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left items-stretch">
            {programmes.map((prog) => (
              <div
                key={prog.id}
                className={`relative flex flex-col justify-between rounded-3xl p-8 sm:p-10 transition-all duration-300 ${
                  prog.highlight
                    ? 'bg-gradient-to-b from-[#220207] to-[#120003] text-white border-2 border-gold shadow-[0_10px_35px_rgba(201,162,77,0.25)] hover:shadow-[0_15px_45px_rgba(201,162,77,0.35)] -translate-y-1'
                    : prog.id === 'prog-03'
                      ? 'bg-ivory/70 border-2 border-gold/45 text-charcoal shadow-md hover:shadow-2xl hover:border-gold'
                      : 'bg-ivory/60 border border-burgundy/15 text-charcoal shadow-md hover:shadow-xl hover:border-gold/40'
                }`}
              >
                {/* Top Badge */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`font-sans text-[11px] font-bold tracking-widest uppercase ${prog.highlight ? 'text-gold' : 'text-gold-dark'}`}>
                      {prog.number}
                    </span>
                    <div className="flex items-center gap-2">
                      {prog.id === 'prog-03' && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-sans font-bold tracking-wider uppercase bg-[#28040a] text-gold border border-gold/40 shadow-sm flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span>
                          LAUNCHING SOON
                        </span>
                      )}
                      <span className={`px-3 py-1 rounded-full text-[10px] font-sans font-bold tracking-wider uppercase ${
                        prog.highlight
                          ? 'bg-gold text-burgundy-dark'
                          : 'bg-burgundy/10 text-burgundy'
                      }`}>
                        {prog.badge}
                      </span>
                    </div>
                  </div>

                  <h3 className={`text-2xl sm:text-3xl font-serif font-bold tracking-wide mb-3 ${prog.highlight ? 'text-white' : 'text-burgundy'}`}>
                    {prog.title}
                  </h3>

                  {/* Elegant Animated "LAUNCHING SOON" Announcement for Advanced Courses */}
                  {prog.id === 'prog-03' && <AdvancedLaunchingSoonAnnouncement />}

                  <p className={`text-xs sm:text-[13px] leading-relaxed mb-6 ${prog.highlight ? 'text-white/80' : 'text-text-secondary'}`}>
                    <strong className={prog.highlight ? 'text-gold' : 'text-burgundy'}>For Whom: </strong>
                    {prog.forWhom}
                  </p>

                  {/* Duration Pill */}
                  <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold mb-6 ${
                    prog.highlight
                      ? 'bg-white/10 text-gold-light border border-gold/30'
                      : 'bg-white text-burgundy border border-burgundy/15 shadow-sm'
                  }`}>
                    <Clock className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                    <span>Duration: {prog.duration}</span>
                  </div>

                  {/* What You Will Learn Section */}
                  <div className="border-t border-gold/20 pt-6 mb-6">
                    <span className={`font-sans text-[10px] font-bold uppercase tracking-wider block mb-4 ${prog.highlight ? 'text-gold' : 'text-gold-dark'}`}>
                      What You Will Learn
                    </span>
                    <ul className="flex flex-col gap-3">
                      {prog.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed">
                          <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${prog.highlight ? 'text-gold' : 'text-gold-dark'}`} />
                          <span className={prog.highlight ? 'text-white/90' : 'text-text-secondary'}>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Fee & CTA */}
                <div className={`border-t pt-6 mt-6 ${prog.highlight ? 'border-white/10' : 'border-burgundy/10'}`}>
                  <div className="flex items-baseline justify-between mb-5">
                    <div>
                      <span className={`text-[10px] uppercase tracking-wider font-semibold block ${prog.highlight ? 'text-white/60' : 'text-text-secondary/70'}`}>
                        Programme Fee
                      </span>
                      <span className={`text-2xl sm:text-3xl font-serif font-bold ${prog.highlight ? 'text-gold' : 'text-burgundy'}`}>
                        {prog.fee}
                      </span>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className={`w-full block text-center py-3.5 px-6 rounded-xl font-sans text-xs uppercase font-bold tracking-wider transition-all duration-300 shadow-md hover:shadow-lg ${
                      prog.highlight
                        ? 'bg-gold-gradient text-burgundy-dark hover:brightness-110 hover:-translate-y-0.5'
                        : 'bg-burgundy text-white hover:bg-burgundy-light hover:-translate-y-0.5'
                    }`}
                  >
                    {prog.id === 'prog-03' ? 'Pre-Register Interest' : 'Enquire Now'}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const renderLearningExperience = () => {
    const stages = [
      {
        step: "01",
        title: "GUIDED PRACTICE",
        desc: "Connect concepts with chart examples, historical replay and structured trading scenarios.",
        icon: <TrendingUp className="w-5 h-5" />
      },
      {
        step: "02",
        title: "ASSESSMENT & FEEDBACK",
        desc: "Check understanding, identify learning gaps and review progress with mentor guidance.",
        icon: <Target className="w-5 h-5" />
      },
      {
        step: "03",
        title: "REFLECTION & DISCIPLINE",
        desc: "Use trading plans and journal reviews to strengthen preparation, risk awareness and decision-making.",
        icon: <ShieldCheck className="w-5 h-5" />
      },
      {
        step: "04",
        title: "CONTINUED CONNECTION",
        desc: "Stay connected through the learning community, with opportunities to ask questions and continue discussions.",
        icon: <Users className="w-5 h-5" />
      }
    ];

    return (
      <section id="experience" className="py-20 md:py-28 bg-gradient-to-b from-[#37060F] via-[#2B040B] to-[#1C0206] text-center relative overflow-hidden text-white border-y border-gold/20">
        {/* Subtle decorative glow */}
        <div className="absolute inset-0 bg-radial-gradient from-burgundy-light/20 via-transparent to-black/40 pointer-events-none"></div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="mb-16">
            <span className="font-sans uppercase text-gold text-[11px] tracking-[0.25em] font-semibold block mb-3">
              METHODOLOGY & APPROACH
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-3 font-bold tracking-wide">
              The Learning Experience.
            </h2>
            <p className="text-lg md:text-xl font-serif text-gold-light mb-4 font-medium italic">
              Learn with Guidance. Develop Through Practice.
            </p>
            <div className="w-[80px] h-[2px] bg-gold mx-auto mb-6 opacity-80"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {stages.map((stage, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-b from-[#240006]/90 to-[#150003]/95 p-8 rounded-2xl border border-gold/25 shadow-lg hover:shadow-[0_0_25px_rgba(201,162,77,0.25)] hover:border-gold hover:-translate-y-1 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-4xl font-bold text-gold/70 group-hover:text-gold transition-colors duration-300">
                      {stage.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/25 group-hover:bg-gold/20 text-gold flex items-center justify-center transition-colors duration-300">
                      {stage.icon}
                    </div>
                  </div>

                  <h3 className="font-serif text-base font-bold text-white mb-3 tracking-wide group-hover:text-gold transition-colors duration-300">
                    {stage.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed font-light">
                    {stage.desc}
                  </p>
                </div>

                <div className="w-12 h-[2px] bg-gold/40 group-hover:w-full group-hover:bg-gold transition-all duration-500 mt-6"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const renderMeetTheBoard = () => {
    const boardDirectors = [
      {
        id: "dir-01",
        name: "KRISHNAMOORTHI VENKATACHALAM",
        title: "Chairman",
        desc: "With over 40 years of financial market experience, he brings a seasoned perspective to Beever Academy. He provides strategic direction, helping shape the academy's priorities and long-term educational vision.",
        img: mentor1Img
      },
      {
        id: "dir-02",
        name: "PRAVEEN PATHIYIL",
        title: "Academic Director",
        desc: "With over 20 years of financial market experience, his background spans fund management, advisory, research and financial publishing. His expertise in Gann and technical analysis informs Beever's academic direction and approach to explaining complex market concepts.",
        img: mentor2Img
      },
      {
        id: "dir-03",
        name: "ABDUL JALEEL",
        title: "Head of Operations",
        desc: "Abdul Jaleel brings nearly three decades of experience in the gold industry and a practical understanding of its market dynamics. He oversees operational coordination and supports the smooth delivery of the academy's programmes.",
        img: mentor5Img
      },
      {
        id: "dir-04",
        name: "MUHAMMED H",
        title: "Academic Head",
        desc: "Muhammed H brings together financial market experience, team leadership and a practical approach to trader education. With a focus on gold, technical analysis and structured strategies, he guides mentor coordination, programme delivery and the student learning experience.",
        img: mentor3Img
      }
    ];

    return (
      <section id="board" className="py-20 md:py-32 bg-[#FAF7F2] text-center relative border-t border-gold/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Section Header */}
          <div className="mb-12 md:mb-16 text-center">
            <span className="font-sans uppercase text-gold-dark text-[11px] tracking-[0.25em] font-semibold block mb-2">
              LEADERSHIP & GOVERNANCE
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-burgundy mb-2 font-bold tracking-wide">
              Meet the Board
            </h2>
            <div className="w-[70px] h-[2px] bg-gold-gradient mx-auto mb-3"></div>
            <p className="text-sm md:text-base text-text-secondary max-w-[800px] mx-auto leading-relaxed font-light">
              Meet the visionaries and leaders driving Beever Academy forward through expertise, dedication and a commitment to excellence.
            </p>
          </div>

          {/* 2 x 2 Profile Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 text-left">
            {boardDirectors.map((director) => (
              <div
                key={director.id}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-gold/30 shadow-[0_8px_20px_-4px_rgba(0,0,0,0.08),0_4px_8px_-2px_rgba(0,0,0,0.04)] -translate-y-1 hover:-translate-y-2 hover:shadow-[0_16px_32px_-6px_rgba(0,0,0,0.12),0_8px_16px_-4px_rgba(0,0,0,0.06)] hover:border-gold/60 transition-all duration-300 group flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-7 relative overflow-hidden"
              >
                {/* Director Portrait with Elegant Burgundy Border */}
                <div className="w-[140px] sm:w-[150px] md:w-[160px] h-[180px] sm:h-[195px] md:h-[205px] flex-shrink-0 p-1 rounded-xl border-2 border-burgundy bg-white shadow-md overflow-hidden group-hover:border-burgundy-light transition-colors duration-300">
                  <img
                    src={director.img}
                    alt={`${director.name}, ${director.title} at Beever Academy`}
                    width="160"
                    height="205"
                    className="w-full h-full object-cover object-top rounded-lg group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Director Information */}
                <div className="flex-1 flex flex-col justify-center text-center sm:text-left">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-burgundy uppercase tracking-wide leading-tight mb-1 group-hover:text-gold-dark transition-colors duration-300">
                    {director.name}
                  </h3>
                  <span className="font-sans text-xs sm:text-[13px] font-semibold text-gold-dark tracking-wider uppercase mb-2.5 block">
                    {director.title}
                  </span>
                  <div className="w-12 h-[1.5px] bg-gold/50 mx-auto sm:mx-0 mb-3.5"></div>
                  <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed font-light text-justify sm:text-left">
                    {director.desc}
                  </p>
                </div>

                {/* Subtle decorative gold line at bottom of card */}
                <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const renderFaculty = () => {
    return (
      <section id="mentors" className="py-20 md:py-28 bg-[#0c0103] text-left relative overflow-hidden">
        {/* Cinematic Backdrop Volumetric lighting */}
        <div className="absolute inset-0 bg-radial-gradient from-burgundy-dark/45 via-[#0c0103] to-[#090001] pointer-events-none z-0"></div>
        <div className="light-blob light-blob-gold z-0 opacity-25"></div>
        <div className="light-blob light-blob-burgundy z-0 opacity-40"></div>

        {/* Backdrop Grid Pattern */}
        <div className="absolute inset-0 terminal-grid-bg opacity-35 z-0 pointer-events-none"></div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">
          <MentorsSliderSection />
        </div>
      </section>
    );
  };

  const renderInsideGallery = () => {
    const environmentPillars = [
      {
        title: "PURPOSEFUL CLASSROOMS",
        desc: "Dedicated workstations and shared screens support focused learning and practical chart analysis.",
        icon: <Monitor className="w-5 h-5" />,
        img: closImg
      },
      {
        title: "A PROFESSIONAL SETTING",
        desc: "A welcoming reception and spaces for discussion, learning and interaction.",
        icon: <Users className="w-5 h-5" />,
        img: officeImg
      },
      {
        title: "DUBAI, FROM THE 49TH FLOOR",
        desc: "Located in Aspin Commercial Tower on Sheikh Zayed Road, with city views and access near Financial Centre Metro.",
        icon: <MapPin className="w-5 h-5" />,
        img: classImg
      }
    ];

    return (
      <section id="blog" className="py-20 md:py-32 bg-white text-center relative overflow-visible">
        {/* Horizontal sweeping gold line at top of section */}
        <div className="inside-sweep-line absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-90 scale-x-0 origin-left z-20"></div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="mb-16">
            <span className="font-sans uppercase text-gold-dark text-[11px] tracking-[0.2em] font-semibold block mb-3">
              ACADEMY FACILITIES
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-burgundy mb-3 font-bold">
              Our Learning Environment.
            </h2>
            <p className="text-lg md:text-xl font-serif text-gold-dark mb-4 font-medium italic">
              A Focused Space. A Wider Perspective.
            </p>
            <div className="w-[80px] h-[2px] bg-gold-gradient mx-auto mb-6"></div>
          </div>

          {/* 3 Core Environment Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-left">
            {environmentPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-ivory/50 border border-burgundy/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-gold/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="h-[200px] overflow-hidden relative">
                  <img
                    src={pillar.img}
                    alt={`${pillar.title} at Beever Academy Dubai`}
                    width="450"
                    height="200"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                    <div className="w-7 h-7 rounded-lg bg-gold/90 text-burgundy-dark flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <span className="font-sans text-[10px] font-bold tracking-wider text-gold-light uppercase">
                      Campus Feature
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-base font-bold text-burgundy mb-2 group-hover:text-gold transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Preserved Inside Gallery Cards */}
          <div className="border-t border-burgundy/10 pt-16">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-burgundy mb-3">
              Inside Beever Academy
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary max-w-[650px] mx-auto mb-10 leading-relaxed">
              Explore our modern workstations, collaborative meeting suites, and academic learning spaces.
            </p>
            <InsideGalleryCards />
          </div>
        </div>
      </section>
    );
  };

  const renderCareers = () => {
    const openings = [
      {
        id: "sen-admissions",
        title: "Senior Student Advisor",
        dept: "Student Relations & Academic Counseling",
        location: "Dubai (On-site)",
        type: "Full-time",
        desc: "Lead student consultations, evaluate applications, and support prospective students in selecting their optimal educational pathway at Beever Academy."
      },
      {
        id: "fin-instructor",
        title: "Financial Markets Instructor",
        dept: "Academic Department",
        location: "Dubai (Hybrid)",
        type: "Full-time or Part-time",
        desc: "Deliver practical, real-market trading education and structured strategy training to aspiring and experienced learners."
      },
      {
        id: "corp-relations",
        title: "Corporate Relations Manager",
        dept: "Business Development",
        location: "Dubai (On-site)",
        type: "Full-time",
        desc: "Build strategic relations with financial institutions, trading firms, and corporate entities in Dubai to support learner career growth."
      }
    ];

    const handleApplyClick = (jobTitle) => {
      careerSubmittingRef.current = false;
      setCareerFormStatus({ loading: false, error: '', handoff: null });
      setSelectedJob(jobTitle);
    };

    const closeCareerModal = () => {
      if (careerSubmittingRef.current) return;
      setSelectedJob(null);
      setCareerFormStatus({ loading: false, error: '', handoff: null });
    };

    const handleCareerSubmit = (e) => {
      e.preventDefault();
      if (careerSubmittingRef.current) return;

      const formEl = e.target;
      const applName = (formEl.querySelector('#appl-name')?.value || '').trim();
      const applEmail = (formEl.querySelector('#appl-email')?.value || '').trim();
      const applResume = (formEl.querySelector('#appl-resume')?.value || '').trim();
      const applMsg = (formEl.querySelector('#appl-msg')?.value || '').trim();

      // Client-side validation with specific error messages
      if (applName.length < 2) {
        setCareerFormStatus({ loading: false, error: 'Please enter your full name (at least 2 characters).', handoff: null });
        showFormPopup({ type: 'error', title: 'Submission failed', message: 'Please enter your full name.' });
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applEmail)) {
        setCareerFormStatus({ loading: false, error: 'Please enter a valid email address.', handoff: null });
        showFormPopup({ type: 'error', title: 'Submission failed', message: 'Please enter a valid email address.' });
        return;
      }
      let validResumeUrl = false;
      try {
        const parsed = new URL(applResume);
        validResumeUrl = parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        validResumeUrl = false;
      }
      if (!validResumeUrl) {
        setCareerFormStatus({ loading: false, error: 'Please enter a valid http:// or https:// resume or portfolio URL.', handoff: null });
        showFormPopup({ type: 'error', title: 'Submission failed', message: 'Please provide a valid resume or portfolio URL starting with https://.' });
        return;
      }
      if (applMsg.length < 10) {
        setCareerFormStatus({ loading: false, error: 'Please write a short cover letter summary (at least 10 characters).', handoff: null });
        showFormPopup({ type: 'error', title: 'Submission failed', message: 'Please include a brief cover letter summary.' });
        return;
      }

      careerSubmittingRef.current = true;
      setCareerFormStatus({ loading: true, error: '', handoff: null });

      const subject = `Job Application: ${selectedJob} - ${applName}`;
      const body = `Job Application - Beever Academy\n\nPosition: ${selectedJob}\nFull Name: ${applName}\nEmail: ${applEmail}\nResume / Portfolio: ${applResume}\n\nCover Letter Summary:\n${applMsg}`;
      const mailtoUrl = `mailto:info@beeveracademy.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const whatsappMsg = `*Job Application - Beever Academy*\n\nPosition: ${selectedJob}\nName: ${applName}\nEmail: ${applEmail}\nResume: ${applResume}\n\nCover Letter:\n${applMsg}`;
      const whatsappUrl = `https://wa.me/971507021275?text=${encodeURIComponent(whatsappMsg)}`;

      try {
        // Attempt opening default email app addressed to info@beeveracademy.com.
        // Because this website has no backend/database server, we MUST NOT claim
        // the application was delivered or stored automatically.
        const mailLink = document.createElement('a');
        mailLink.href = mailtoUrl;
        mailLink.style.display = 'none';
        document.body.appendChild(mailLink);
        mailLink.click();
        document.body.removeChild(mailLink);

        setCareerFormStatus({
          loading: false,
          error: '',
          handoff: {
            applicant: applName,
            email: applEmail,
            job: selectedJob,
            mailtoUrl,
            whatsappUrl,
            plainText: body
          }
        });
      } catch {
        setCareerFormStatus({
          loading: false,
          error: 'Could not launch your email client automatically. Please use the Email or WhatsApp links below to send your application.',
          handoff: {
            applicant: applName,
            email: applEmail,
            job: selectedJob,
            mailtoUrl,
            whatsappUrl,
            plainText: body
          }
        });
        showFormPopup({
          type: 'error',
          title: 'Submission failed',
          message: 'Could not open your email app automatically. Please send your application using the Email or WhatsApp buttons.',
          mailtoUrl,
          whatsappUrl
        });
      } finally {
        careerSubmittingRef.current = false;
      }
    };

    return (
      <section id="careers" className="py-20 md:py-32 bg-ivory text-center relative">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="mb-20">
            <span className="font-sans uppercase text-gold-dark text-[11px] tracking-[0.2em] font-semibold block mb-3">
              Careers at Beever Academy
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-burgundy mb-6">
              Shape the Future of Professional Learning
            </h2>
            <div className="w-[80px] h-[2px] bg-gold-gradient mx-auto mb-6"></div>
            <p className="text-sm text-text-secondary max-w-[650px] mx-auto leading-relaxed">
              Join an elite team of educators, specialists, and academic advisors dedicated to cultivating the next generation of financial and business leaders in Dubai.
            </p>
          </div>

          <div className="careers-grid-el flex flex-col gap-8 max-w-[1000px] mx-auto text-left">
            {openings.map((job) => (
              <div
                key={job.id}
                className="career-card-el bg-white border border-black/5 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 group relative overflow-hidden"
              >
                <div className="flex-grow">
                  <span className="font-sans text-[10px] font-bold text-gold-dark uppercase tracking-widest block mb-2">
                    {job.dept}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-burgundy mb-2 group-hover:text-gold transition-colors duration-300">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-4 items-center text-[11px] text-text-secondary/70 font-semibold mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      {job.type}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed max-w-[700px]">
                    {job.desc}
                  </p>
                </div>

                <div className="flex-shrink-0 w-full md:w-auto">
                  <button
                    onClick={() => handleApplyClick(job.title)}
                    className="btn btn-burgundy bg-burgundy hover:bg-burgundy-light text-white text-[11px] px-8 py-4 font-bold uppercase tracking-widest rounded-xl transition-all duration-300 w-full md:w-auto hover:-translate-y-[2px] shadow-sm hover:shadow-md cursor-pointer block text-center"
                  >
                    Apply For Role
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Modal */}
        {selectedJob && (
          <div className="fixed inset-0 bg-burgundy-dark/65 backdrop-blur-[6px] flex justify-center items-center z-[10000] px-4 py-6 overflow-y-auto">
            <div className="bg-white border border-gold/30 rounded-2xl w-full max-w-[550px] p-6 sm:p-10 shadow-2xl relative animate-grid-fade text-left text-charcoal my-auto max-h-[calc(100dvh-3rem)] overflow-y-auto">
              <button
                type="button"
                onClick={closeCareerModal}
                disabled={careerFormStatus.loading}
                className="absolute top-5 right-5 text-burgundy/65 hover:text-burgundy transition-colors cursor-pointer disabled:opacity-40"
                aria-label="Close Modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mb-6 pr-8">
                <span className="font-sans text-[10px] font-bold text-gold-dark uppercase tracking-widest block mb-1">
                  Job Application
                </span>
                <h3 className="text-2xl font-serif text-burgundy font-bold">
                  {selectedJob}
                </h3>
              </div>

              {careerFormStatus.error && (
                <div role="alert" className="mb-5 p-4 rounded-xl bg-red-50 border border-red-300 text-red-900 flex items-start gap-2.5 text-xs">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Submission failed</p>
                    <p className="mt-0.5 leading-relaxed">{careerFormStatus.error}</p>
                  </div>
                </div>
              )}

              {careerFormStatus.handoff ? (
                <div className="flex flex-col gap-4">
                  <div className="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs leading-relaxed">
                    <p className="font-bold text-sm text-burgundy mb-1.5">Action required to send your application</p>
                    <p>
                      This website does not currently have a backend server or file-storage database connected, so your application has <strong>not been automatically sent or stored</strong> yet.
                    </p>
                    <p className="mt-2">
                      We have prepared a draft addressed to <strong>info@beeveracademy.com</strong> for <strong>{careerFormStatus.handoff.applicant}</strong>. Please press <strong>Send</strong> in your email app (and attach your PDF resume if needed), or send it via WhatsApp below.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={careerFormStatus.handoff.mailtoUrl}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-burgundy hover:bg-burgundy-light text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <Mail className="w-4 h-4" /> Open Email App
                    </a>
                    <a
                      href={careerFormStatus.handoff.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" /> Send via WhatsApp
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-burgundy/10">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(careerFormStatus.handoff.plainText).then(() => {
                          showFormPopup({
                            type: 'success',
                            title: 'Application details copied',
                            message: 'Paste them into your email to info@beeveracademy.com and attach your resume.'
                          });
                        }).catch(() => {
                          showFormPopup({
                            type: 'error',
                            title: 'Copy failed',
                            message: 'Please use the Open Email App or Send via WhatsApp button.'
                          });
                        });
                      }}
                      className="text-xs font-semibold text-burgundy hover:text-gold-dark underline cursor-pointer bg-transparent border-none p-0"
                    >
                      Copy application text
                    </button>
                    <button
                      type="button"
                      onClick={closeCareerModal}
                      className="text-xs font-semibold text-text-secondary hover:text-burgundy cursor-pointer bg-transparent border-none p-0"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCareerSubmit} noValidate className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="appl-name" className="font-sans text-[10px] font-semibold uppercase tracking-wider text-burgundy-dark">Full Name</label>
                    <input
                      type="text"
                      id="appl-name"
                      placeholder="Enter your full name"
                      required
                      disabled={careerFormStatus.loading}
                      className="font-sans text-sm p-3.5 border border-burgundy/10 bg-white rounded-xl focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/15 transition-all duration-200 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="appl-email" className="font-sans text-[10px] font-semibold uppercase tracking-wider text-burgundy-dark">Email Address</label>
                    <input
                      type="email"
                      id="appl-email"
                      placeholder="Enter your email address"
                      required
                      disabled={careerFormStatus.loading}
                      className="font-sans text-sm p-3.5 border border-burgundy/10 bg-white rounded-xl focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/15 transition-all duration-200 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="appl-resume" className="font-sans text-[10px] font-semibold uppercase tracking-wider text-burgundy-dark">Resume / Portfolio Link</label>
                    <input
                      type="url"
                      id="appl-resume"
                      placeholder="https://linkedin.com/in/username or drive link"
                      required
                      disabled={careerFormStatus.loading}
                      className="font-sans text-sm p-3.5 border border-burgundy/10 bg-white rounded-xl focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/15 transition-all duration-200 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="appl-msg" className="font-sans text-[10px] font-semibold uppercase tracking-wider text-burgundy-dark">Cover Letter Summary</label>
                    <textarea
                      id="appl-msg"
                      rows="4"
                      placeholder="Tell us why you are a great fit for Beever Academy..."
                      required
                      disabled={careerFormStatus.loading}
                      className="font-sans text-sm p-3.5 border border-burgundy/10 bg-white rounded-xl focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/15 transition-all duration-200 disabled:opacity-60"
                    ></textarea>
                  </div>

                  <p className="text-[11px] text-text-secondary leading-relaxed -mt-1">
                    Note: Submitting prepares an email draft to <strong>info@beeveracademy.com</strong> (and a WhatsApp option for <strong>+971 50 702 1275</strong>) because this site does not store uploads on a server.
                  </p>

                  <button
                    type="submit"
                    disabled={careerFormStatus.loading}
                    className="btn btn-burgundy bg-burgundy hover:bg-burgundy-light text-white font-bold uppercase tracking-widest py-4 w-full cursor-pointer rounded-xl disabled:opacity-75 disabled:cursor-not-allowed hover:-translate-y-[2px] shadow-sm hover:shadow-md transition-all duration-300 text-xs mt-1"
                  >
                    {careerFormStatus.loading ? 'PREPARING APPLICATION...' : 'PREPARE & SEND APPLICATION'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </section>
    );
  };

  const renderTestimonials = () => (
    <section id="testimonials" className="py-20 md:py-32 bg-ivory">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="font-sans uppercase text-gold-dark text-[11px] tracking-[0.2em] font-semibold block mb-3">
            Alumni Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-burgundy mb-6">
            Student Success Stories
          </h2>
          <div className="w-[80px] h-[2px] bg-gold-gradient mx-auto"></div>
        </div>

        <div className="max-w-[850px] mx-auto relative px-4 sm:px-16">
          <div
            className="relative h-[480px] sm:h-[380px] overflow-hidden"
            onMouseEnter={() => setIsTestimonialHovered(true)}
            onMouseLeave={() => setIsTestimonialHovered(false)}
          >
            {testimonials.map((test, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex flex-col justify-center items-center text-center transition-all duration-500 ease-in-out ${index === currentTestimonial ? 'opacity-100 visible translate-y-0 scale-100' : 'opacity-0 invisible translate-y-5 scale-95'}`}
              >
                <div className="bg-white border border-black/5 rounded-2xl p-8 sm:p-10 shadow-md relative max-w-[750px] mx-auto">
                  {/* Heading tag */}
                  <span className="font-sans text-[10px] font-bold text-gold-dark uppercase tracking-widest block mb-4">
                    {test.heading}
                  </span>

                  {/* Stars Rating */}
                  <div className="flex gap-1 justify-center mb-6">
                    {Array(test.rating).fill().map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>

                  <div className="relative pt-6 mb-8">
                    <Quote className="absolute -top-4 left-1/2 -translate-x-1/2 w-[36px] h-[36px] text-gold-light/45" />
                    <p className="font-serif text-xl sm:text-2xl text-burgundy-dark italic leading-relaxed">
                      "{test.text}"
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-4 border-t border-burgundy/10 pt-6 mt-4">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full bg-[#170105] text-gold border-2 border-gold shadow-sm flex items-center justify-center font-serif text-lg font-bold tracking-wider flex-shrink-0"
                    >
                      {test.initials}
                    </div>
                    <div className="text-left">
                      <h3 className="text-base text-burgundy font-serif font-bold">{test.name}</h3>
                      <span className="font-sans text-[10px] uppercase tracking-wider text-text-secondary block mt-0.5">
                        {test.meta}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Slider Arrow Buttons */}
          <button
            onClick={() => handleTestimonialNav(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 border border-burgundy/15 rounded-full w-12 h-12 flex justify-center items-center bg-white text-burgundy hover:bg-burgundy hover:text-white hover:border-burgundy hover:shadow-lg transition-all duration-300 cursor-pointer hidden md:flex z-20"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleTestimonialNav(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 border border-burgundy/15 rounded-full w-12 h-12 flex justify-center items-center bg-white text-burgundy hover:bg-burgundy hover:text-white hover:border-burgundy hover:shadow-lg transition-all duration-300 cursor-pointer hidden md:flex z-20"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className="p-2.5 flex items-center justify-center cursor-pointer border-none bg-transparent"
                aria-label={`Slide ${index + 1}`}
              >
                <span className={`block h-2 transition-all duration-300 rounded-full ${index === currentTestimonial ? 'bg-gold-dark w-6' : 'bg-burgundy/15 w-2'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const renderContact = () => (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="font-sans uppercase text-gold-dark text-[11px] tracking-[0.2em] font-semibold block mb-3">
            Contact & Location Details
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-burgundy mb-3 font-bold">
            Your Next Chapter Starts Here.
          </h2>
          <p className="text-lg md:text-xl font-serif text-gold-dark mb-4 font-medium italic">
            Visit. Ask. Explore Your Learning Path.
          </p>
          <div className="w-[80px] h-[2px] bg-gold-gradient mx-auto mb-6"></div>
          <p className="text-sm md:text-base text-text-secondary max-w-[850px] mx-auto leading-relaxed text-justify md:text-center">
            Meet our team, explore the academy and discuss the programme that fits your experience and learning goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Form Wrap */}
          <div className="lg:col-span-7 bg-[#F2ECE1] p-8 sm:p-12 border border-burgundy/15 rounded-3xl shadow-md text-left flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif text-burgundy mb-6 font-bold flex items-center justify-between">
                <span>Enquiry Form</span>
                <span className="text-[10px] font-sans text-burgundy/70 font-bold tracking-wider uppercase border border-burgundy/20 px-3 py-1 rounded-full bg-white/60">Priority Consultation</span>
              </h3>

              {formStatus.submitted && (
                <div className="bg-[#e6fffa] border border-[#319795] text-[#234e52] p-5 rounded-xl flex flex-col gap-3 mb-8 animate-chatbot-slide text-left">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#319795] flex-shrink-0" />
                    <span className="font-bold text-sm">Form submitted successfully</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Thank you for reaching out! Your enquiry has been redirected to our official WhatsApp (<strong>+971 50 702 1275</strong>), and <strong>Bee Assistant</strong> is open below to assist you.
                  </p>
                  <div className="flex flex-wrap gap-3 items-center pt-1">
                    {formStatus.whatsappUrl && (
                      <a
                        href={formStatus.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white bg-[#25D366] hover:bg-[#20ba5a] px-3 py-1.5 rounded-lg transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> Open WhatsApp
                      </a>
                    )}
                    {formStatus.mailtoUrl && (
                      <a
                        href={formStatus.mailtoUrl}
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white bg-burgundy hover:bg-burgundy-light px-3 py-1.5 rounded-lg transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" /> Send via Email
                      </a>
                    )}
                    <button
                      onClick={() => setFormStatus({ loading: false, submitted: false, error: '', whatsappUrl: '', mailtoUrl: '' })}
                      className="text-xs text-[#319795] hover:text-[#234e52] font-semibold underline cursor-pointer border-none bg-transparent p-0"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              )}

              {formStatus.error && (
                <div className="bg-red-50 border border-red-300 text-red-900 p-5 rounded-xl flex flex-col gap-3 mb-8 animate-chatbot-slide text-left">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="font-bold text-sm">Submission failed</span>
                  </div>
                  <p className="text-xs leading-relaxed">{formStatus.error}</p>
                  {(formStatus.whatsappUrl || formStatus.mailtoUrl) && (
                    <div className="flex flex-wrap gap-3 items-center pt-1">
                      {formStatus.whatsappUrl && (
                        <a
                          href={formStatus.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white bg-[#25D366] hover:bg-[#20ba5a] px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> Open WhatsApp
                        </a>
                      )}
                      {formStatus.mailtoUrl && (
                        <a
                          href={formStatus.mailtoUrl}
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white bg-burgundy hover:bg-burgundy-light px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" /> Send via Email
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <form onSubmit={handleInquirySubmit} className="flex flex-col gap-5 flex-1 justify-between mt-2">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="font-sans text-[11px] font-bold uppercase tracking-wider text-burgundy-dark">Full Name</label>
                  <input type="text" id="name" placeholder="John Doe" required className="font-sans text-sm p-3.5 border border-burgundy/15 bg-white text-burgundy-dark placeholder:text-gray-400 font-medium rounded-xl focus:outline-none focus:border-gold-dark focus:ring-4 focus:ring-gold/20 transition-all duration-200 shadow-sm" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="font-sans text-[11px] font-bold uppercase tracking-wider text-burgundy-dark">Phone Number</label>
                  <input type="tel" id="phone" placeholder="+971 50 000 0000" required className="font-sans text-sm p-3.5 border border-burgundy/15 bg-white text-burgundy-dark placeholder:text-gray-400 font-medium rounded-xl focus:outline-none focus:border-gold-dark focus:ring-4 focus:ring-gold/20 transition-all duration-200 shadow-sm" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="msg" className="font-sans text-[11px] font-bold uppercase tracking-wider text-burgundy-dark">Message</label>
                  <textarea id="msg" rows="4" placeholder="Discuss your experience and learning goals..." required className="font-sans text-sm p-3.5 border border-burgundy/15 bg-white text-burgundy-dark placeholder:text-gray-400 font-medium rounded-xl focus:outline-none focus:border-gold-dark focus:ring-4 focus:ring-gold/20 transition-all duration-200 shadow-sm"></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={formStatus.loading}
                className="btn btn-burgundy bg-burgundy hover:bg-burgundy-light text-white font-bold uppercase tracking-widest py-4 w-full cursor-pointer rounded-xl disabled:opacity-75 hover:-translate-y-[2px] shadow-md hover:shadow-lg transition-all duration-300 mt-2"
              >
                {formStatus.loading ? 'PROCESSING...' : 'Submit Enquiry'}
              </button>
            </form>
          </div>

          {/* Info Cards Wrap */}
          <div className="lg:col-span-5 flex flex-col gap-5 text-left h-full justify-between">
            {/* Phone Card */}
            <a
              href="tel:+97148923151"
              className="flex gap-5 items-start bg-ivory/60 p-6 border border-burgundy/10 rounded-2xl shadow-sm hover:shadow-md hover:border-gold/40 hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-[46px] h-[46px] bg-white border border-burgundy/10 rounded-full flex justify-center items-center text-burgundy flex-shrink-0 group-hover:scale-105 group-hover:text-gold transition-all duration-300 shadow-sm">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-serif text-burgundy font-bold mb-1 group-hover:text-gold transition-colors duration-300">Call Us</h3>
                <p className="text-sm font-semibold text-text-secondary group-hover:text-burgundy transition-colors duration-200">+971 4 892 3151</p>
                <span className="text-[11px] text-text-secondary/70">Click to call directly</span>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/971507021275"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-5 items-start bg-ivory/60 p-6 border border-burgundy/10 rounded-2xl shadow-sm hover:shadow-md hover:border-gold/40 hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-[46px] h-[46px] bg-white border border-burgundy/10 rounded-full flex justify-center items-center text-burgundy flex-shrink-0 group-hover:scale-105 group-hover:text-gold transition-all duration-300 shadow-sm">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-serif text-burgundy font-bold mb-1 group-hover:text-gold transition-colors duration-300">WhatsApp</h3>
                <p className="text-sm font-semibold text-text-secondary group-hover:text-burgundy transition-colors duration-200">+971 50 702 1275</p>
                <span className="text-[11px] text-text-secondary/70">Open WhatsApp conversation</span>
              </div>
            </a>

            {/* Academy Location Card */}
            <div className="bg-ivory/60 p-6 border border-burgundy/10 rounded-2xl shadow-sm">
              <div className="flex gap-5 items-start mb-3">
                <div className="w-[46px] h-[46px] bg-white border border-burgundy/10 rounded-full flex justify-center items-center text-burgundy flex-shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5 text-gold-dark" />
                </div>
                <div>
                  <h3 className="text-base font-serif text-burgundy font-bold mb-1">Academy Location</h3>
                  <p className="text-xs font-semibold text-burgundy-dark mb-1">
                    Beever Professional and Management Development Training LLC
                  </p>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Office 4904, 49th Floor, Aspin Commercial Tower, Sheikh Zayed Road, Dubai, UAE.
                  </p>
                  <p className="text-[11px] text-gold-dark font-medium mt-1">
                    Nearby Landmark: Near Financial Centre Metro, Exit 2.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-burgundy/10 text-xs text-text-secondary">
                <Clock className="w-3.5 h-3.5 text-gold-dark flex-shrink-0" />
                <span>Office Hours: <strong>10:00 AM to 8:00 PM</strong></span>
              </div>
            </div>

            {/* Website & Maps Links */}
            <div className="flex gap-4 items-center">
              <a
                href="https://www.beeveracademy.com/"
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-burgundy/5 border border-burgundy/15 hover:border-gold/50 text-xs font-bold text-burgundy transition-all duration-200"
              >
                <Globe className="w-3.5 h-3.5 text-gold-dark" />
                <span>beeveracademy.com</span>
              </a>

              <a
                href="https://maps.google.com/?q=Aspin+Commercial+Tower+Dubai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gold-gradient text-burgundy-dark text-xs font-bold uppercase tracking-wider hover:shadow-md transition-all duration-200"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>View on Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen text-charcoal font-sans bg-white relative overflow-x-hidden">
      <CursorSparkleTrail />
      {/* ==========================================
         PAGE LOADER
         ========================================== */}
      {isLoading && (
        <div className="fixed inset-0 bg-burgundy-dark flex justify-center items-center z-[9999] transition-opacity duration-800">
          <div className="flex flex-col items-center justify-center text-center">
            {/* Logo used here */}
            <div className="gold-glass-logo-frame w-[130px] h-[130px] animate-logo-pulse mb-6">
              <img src={logo} alt="Beever Academy Emblem" width="130" height="130" className="w-full h-full object-contain" />
            </div>
            <div className="w-[180px] h-[2px] bg-white/10 my-6 relative overflow-hidden">
              <div className="h-full bg-gold-gradient w-full animate-bar-fill"></div>
            </div>
            <span className="font-serif text-gold-light tracking-[0.3em] pl-[0.3em] text-sm font-medium block">
              BEEVER ACADEMY
            </span>
          </div>
        </div>
      )}

      {/* ==========================================
         STICKY HEADER NAVBAR
         ========================================== */}
      <nav className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ${isScrolled ? 'py-4 bg-[#1a0206] border-b border-gold/10 shadow-md' : 'py-6 bg-[#1a0206]/95 border-b border-burgundy/20 shadow-sm'}`}>
        <div className="w-full px-4 sm:px-6 md:px-10 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3">
            {/* Logo used here */}
            <div className="gold-glass-logo-frame w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] flex-shrink-0">
              <img src={logo} alt="Beever Academy Logo" width="62" height="62" className="w-full h-full object-contain" />
            </div>
            <span className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-semibold tracking-wider transition-colors duration-300 text-white whitespace-nowrap">
              BEEVER <span className="text-gold">ACADEMY</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-4 xl:gap-6">
            {['home', 'about', 'programs', 'mentors', 'blog', 'careers', 'contact'].map(sec => (
              <li key={sec}>
                <a
                  href={`#${sec}`}
                  className={`font-sans text-xs xl:text-sm uppercase tracking-wider font-bold transition-all duration-200 relative py-2 whitespace-nowrap ${activeNavSection === sec
                      ? 'text-gold-light after:w-full'
                      : 'text-white/80 hover:text-gold-light after:w-0'
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all after:duration-300`}
                >
                  {sec.replace('-', ' ')}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://ai.beeveracademy.com"
                className="gold-gradient-bg inline-flex items-center gap-2 px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-full text-charcoal font-sans text-[11px] xl:text-xs uppercase font-bold tracking-wider whitespace-nowrap shadow-md hover:brightness-110 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(201,162,77,0.45)] transition-all duration-300"
              >
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5 object-contain opacity-65 brightness-75 contrast-125"
                />
                <span>AI &amp; WEB-3 ACADEMY</span>
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-6">
            <div className="hidden sm:grid grid-cols-[20px_1fr] items-center gap-x-2 gap-y-1 text-left text-xs tracking-wider">
              <div className="flex justify-center text-gold/80">
                <Phone className="w-4 h-4" />
              </div>
              <a href="tel:+97148923151" className="text-gold-light hover:text-white transition-colors duration-200 font-bold font-mono text-[17px] tracking-[0.05em] leading-none">
                +971 4 892 3151
              </a>
              <div className="flex justify-center text-white/60">
                <Mail className="w-3.5 h-3.5" />
              </div>
              <a href="mailto:info@beeveracademy.com" className="text-white/70 hover:text-gold-light transition-colors duration-200 text-[12px] font-sans leading-none">
                info@beeveracademy.com
              </a>
            </div>
            {/* Mobile Hamburger toggle */}
            <button
              className="lg:hidden flex flex-col gap-[6px] cursor-pointer z-[1100] text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <>
                  <span className="w-6 h-[2px] block transition-colors duration-300 bg-white"></span>
                  <span className="w-6 h-[2px] block transition-colors duration-300 bg-white"></span>
                  <span className="w-6 h-[2px] block transition-colors duration-300 bg-white"></span>
                </>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-burgundy-dark z-[990] flex flex-col justify-start items-center overflow-y-auto pt-28 pb-12 transition-all duration-500">
          <ul className="flex flex-col items-center gap-8">
            {['home', 'about', 'programs', 'mentors', 'blog', 'careers', 'contact'].map(sec => (
              <li key={sec} onClick={() => setMobileMenuOpen(false)}>
                <a href={`#${sec}`} className="font-serif text-white text-3xl tracking-wide hover:text-gold transition-colors duration-200 capitalize font-bold">
                  {sec.replace('-', ' ')}
                </a>
              </li>
            ))}
            <li onClick={() => setMobileMenuOpen(false)} className="pt-2">
              <a
                href="https://ai.beeveracademy.com"
                className="gold-gradient-bg inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-charcoal font-sans text-sm sm:text-base uppercase font-bold tracking-wider whitespace-nowrap shadow-lg hover:brightness-110 hover:scale-[1.03] transition-all duration-300"
              >
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain opacity-55 brightness-75 contrast-125"
                />
                <span>AI &amp; WEB-3 ACADEMY</span>
              </a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)} className="mt-6 flex flex-col items-center gap-2">
              <a href="tel:+97148923151" className="flex items-center gap-2 font-serif text-gold-light text-2xl tracking-wide font-bold">
                <Phone className="w-6 h-6 text-gold/80" />
                +971 4 892 3151
              </a>
              <a href="mailto:info@beeveracademy.com" className="flex items-center gap-2 font-sans text-white/75 text-lg hover:text-gold-light transition-colors duration-200">
                <Mail className="w-5 h-5 text-white/60" />
                info@beeveracademy.com
              </a>
            </li>
          </ul>
        </div>
      )}

      <>
        {renderHero()}
        {renderTwoSchools()}
        {renderAbout()}
        {renderGlobalNetwork()}
        {renderStrengths()}
        {renderLearningExperience()}
        {renderMeetTheBoard()}
        {renderFaculty()}
        {renderInsideGallery()}
        {renderCareers()}
        {renderTestimonials()}
        {renderContact()}
      </>

      {/* ==========================================
         FOOTER SECTION
         ========================================== */}
      <footer className="bg-burgundy-dark text-white border-t-2 border-gold">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 py-20 md:py-28 text-left">

          {/* Brand Col */}
          <div className="flex flex-col gap-6">
            <a href="#home" className="flex items-center gap-3">
              {/* Logo used here */}
              <div className="gold-glass-logo-frame w-[64px] h-[64px] flex-shrink-0">
                <img src={logo} alt="Beever Academy Logo" width="64" height="64" loading="lazy" decoding="async" className="w-full h-full object-contain" />
              </div>
              <span className="font-serif text-white text-[15px] sm:text-base font-semibold tracking-wider leading-snug max-w-[280px]">
                Beever Professional and Management Development Training LLC
              </span>
            </a>
            <p className="font-sans text-[10px] font-semibold text-gold uppercase tracking-wider">
              Where Trading Knowledge Meets Practice
            </p>
            <p className="text-xs text-text-light leading-relaxed">
              Dubai-based training academy focused on trading and financial market education through structured lessons and practical chart analysis.
            </p>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-gold/30 text-[11px] text-gold w-fit">
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Approved and permitted by KHDA</span>
            </div>
            <div className="flex gap-4">
              {[
                { icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
                { icon: <Instagram className="w-4 h-4" />, label: "Instagram" },
                { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
                { icon: <Youtube className="w-4 h-4" />, label: "YouTube" }
              ].map((soc, i) => (
                <a key={i} href="#" className="w-[38px] h-[38px] bg-white/5 border border-white/10 rounded-full flex justify-center items-center text-white hover:bg-gold-gradient hover:text-burgundy-dark hover:border-transparent hover:scale-105 transition-all duration-300" aria-label={soc.label}>
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="flex flex-col gap-6">
            <p className="text-lg text-gold font-serif font-semibold relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-9 after:h-[1px] after:bg-gold">
              Quick Links
            </p>
            <ul className="flex flex-col gap-4 text-xs text-text-light">
              {['about', 'programs', 'mentors', 'blog', 'contact'].map(link => (
                <li key={link}>
                  <a href={`#${link}`} className="hover:text-gold-light hover:pl-1 transition-all duration-200 capitalize">
                    {link.replace('-', ' ')}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Col */}
          <div className="flex flex-col gap-6">
            <p className="text-lg text-gold font-serif font-semibold relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-9 after:h-[1px] after:bg-gold">
              Programmes
            </p>
            <ul className="flex flex-col gap-4 text-xs text-text-light">
              {[
                { name: 'Programme 01 – Foundation', fee: 'AED 1,850' },
                { name: 'Programme 02 – Intermediate', fee: 'AED 5,500' },
                { name: 'Programme 03 – Advanced', fee: 'AED 11,000' }
              ].map(prog => (
                <li key={prog.name}>
                  <a href="#programs" className="hover:text-gold-light hover:pl-1 transition-all duration-200 flex justify-between items-center">
                    <span>{prog.name}</span>
                    <span className="text-gold/80 font-mono text-[11px]">{prog.fee}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="flex flex-col gap-6">
            <p className="text-lg text-gold font-serif font-semibold relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-9 after:h-[1px] after:bg-gold">
              Contact Us
            </p>
            <ul className="flex flex-col gap-5 text-xs text-text-light">
              <li className="flex gap-4 items-start">
                <MapPin className="w-[18px] h-[18px] text-gold mt-[2px] flex-shrink-0" />
                <a href="https://maps.google.com/?q=Aspin+Commercial+Tower+Dubai" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light transition-colors duration-200 leading-relaxed">
                  Office 4904, 49th Floor, Aspin Commercial Tower, Sheikh Zayed Road, Trade Centre First, Dubai, UAE (Near Financial Centre Metro, Exit 2)
                </a>
              </li>
              <li className="flex gap-4 items-start">
                <Phone className="w-[18px] h-[18px] text-gold mt-[2px] flex-shrink-0" />
                <a href="tel:+97148923151" className="hover:text-gold-light transition-colors duration-200 font-bold">
                  +971 4 892 3151
                </a>
              </li>
              <li className="flex gap-4 items-start">
                <MessageSquare className="w-[18px] h-[18px] text-gold mt-[2px] flex-shrink-0" />
                <a href="https://wa.me/971507021275" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light transition-colors duration-200 font-bold">
                  WhatsApp: +971 50 702 1275
                </a>
              </li>
              <li className="flex gap-4 items-start">
                <Mail className="w-[18px] h-[18px] text-gold mt-[2px] flex-shrink-0" />
                <a href="mailto:info@beeveracademy.com" className="hover:text-gold-light transition-colors duration-200">
                  info@beeveracademy.com
                </a>
              </li>
              <li className="flex gap-4 items-start">
                <Globe className="w-[18px] h-[18px] text-gold mt-[2px] flex-shrink-0" />
                <a href="https://www.beeveracademy.com/" className="hover:text-gold-light transition-colors duration-200">
                  www.beeveracademy.com
                </a>
              </li>
              <li className="flex gap-4 items-start">
                <Clock className="w-[18px] h-[18px] text-gold mt-[2px] flex-shrink-0" />
                <span>Office Hours: 10:00 AM to 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>


        {/* Bottom Bar */}
        <div className="bg-[#240000] border-t border-white/5 py-8">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 text-center md:text-left">
            <p>&copy; 2026 Beever Professional and Management Development Training LLC. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
              <a
                href="https://www.instagram.com/intellex.web?igsh=MWZyenU0bWc3M2RxOQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200 flex items-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5" />
                Meet the Developers
              </a>
            </div>
          </div>
        </div>
      </footer>
      {formPopup && (
        <div
          role="alert"
          aria-live="assertive"
          className={`fixed top-24 left-1/2 -translate-x-1/2 z-[10050] w-[calc(100%-2rem)] max-w-[440px] rounded-2xl p-4 sm:p-5 shadow-2xl border backdrop-blur-md animate-chatbot-slide ${
            formPopup.type === 'success'
              ? 'bg-[#1a0206]/95 border-gold/60 text-white shadow-[0_12px_35px_rgba(0,0,0,0.45)]'
              : 'bg-[#2a060b]/95 border-red-400/70 text-white shadow-[0_12px_35px_rgba(0,0,0,0.5)]'
          }`}
        >
          <div className="flex items-start gap-3 text-left">
            {formPopup.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className={`font-serif text-base font-bold tracking-wide ${formPopup.type === 'success' ? 'text-gold-light' : 'text-red-300'}`}>
                {formPopup.title}
              </p>
              <p className="text-xs text-white/80 leading-relaxed mt-1">
                {formPopup.message}
              </p>
              {(formPopup.whatsappUrl || formPopup.mailtoUrl) && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {formPopup.whatsappUrl && (
                    <a
                      href={formPopup.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-[#25D366] hover:bg-[#20ba5a] text-white px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                  )}
                  {formPopup.mailtoUrl && (
                    <a
                      href={formPopup.mailtoUrl}
                      className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider gold-gradient-bg text-burgundy-dark px-3 py-1.5 rounded-lg hover:brightness-110 transition-all"
                    >
                      <Mail className="w-3.5 h-3.5" /> Email
                    </a>
                  )}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setFormPopup(null)}
              aria-label="Close notification"
              className="text-white/60 hover:text-white transition-colors cursor-pointer flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
      {renderChatbot()}
      {/* Floating Action Buttons: Bee Assistant & WhatsApp Stacked Vertically */}
      <div className="fixed bottom-6 right-6 z-[900] flex flex-col items-end gap-3.5">
        {/* Bee Assistant Floating Toggle (Top) */}
        <button
          onClick={() => {
            if (!isChatbotOpen && chatbotMessages.length === 0) {
              setChatbotMessages([{
                sender: 'bot',
                text: `Hello! I am Bee Assistant, your official AI guide at Beever Academy. 🐝✨\n\nHow can I assist you with our courses, enrollment, or campus location today?`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                whatsappUrl: "https://wa.me/971507021275"
              }]);
            }
            setIsChatbotOpen(!isChatbotOpen);
          }}
          className="w-14 h-14 rounded-full gold-gradient-bg text-burgundy-dark flex justify-center items-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 group cursor-pointer border border-gold/40 relative"
          aria-label="Open Bee Assistant AI"
        >
          <Sparkles className="w-6 h-6 text-burgundy-dark animate-pulse" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full border-2 border-burgundy-dark animate-ping"></span>
          <span className="absolute right-16 top-3 scale-0 group-hover:scale-100 transition-all duration-200 bg-burgundy-dark border border-gold/30 px-3 py-1.5 rounded-lg text-xs tracking-wider text-gold-light font-semibold shadow-lg whitespace-nowrap">
            Bee Assistant AI
          </span>
        </button>

        {/* WhatsApp Direct Link (Bottom) */}
        <a
          href="https://wa.me/971507021275"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex justify-center items-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 group relative"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.008c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span className="absolute right-16 top-3 scale-0 group-hover:scale-100 transition-all duration-200 bg-burgundy px-3 py-1.5 rounded-lg text-xs tracking-wider text-white font-semibold shadow-md whitespace-nowrap">
            Chat on WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
