"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Header.css";
import Image from "next/image";
import logo from "../assets/logo-removebg-preview.png";

const Header = () => {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const navOffsetTopRef = useRef<number>(0);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const measureNavPosition = () => {
      if (navRef.current) {
        const rect = navRef.current.getBoundingClientRect();
        navOffsetTopRef.current = rect.top + window.scrollY;
      }
    };

    measureNavPosition();

    const handleScroll = () => {
      if (navRef.current) {
        setIsSticky(window.scrollY >= navOffsetTopRef.current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems: {
    label: string;
    href?: string;
    dropdown?: boolean;
    eyebrow?: string;
    title?: string;
    description?: string;
    items?: { label: string; href: string; desc?: string }[];
  }[] = [
    { label: "Home", href: "https://kodystack.com/" },
    {
      label: "Services",
      dropdown: true,
      eyebrow: "CAPABILITIES",
      title: "Technology built for what's next.",
      description: "From first product idea to enterprise-scale transformation, turn ambitious plans into lasting systems.",
      items: [
        { label: "Web Development", href: "/services/web-development", desc: "Digital products shaped around real people and real goals." },
        { label: "Generative AI", href: "/services/generative-ai", desc: "Practical AI that automates work and unlocks new insight." },
        { label: "SAP", href: "/services/sap", desc: "Connected platforms for clearer, more efficient operations." },
        { label: "Mobile Development", href: "/services/mobile-app-development", desc: "Intuitive iOS and Android apps people want to use." },
        { label: "MVP Development", href: "/services/mvp-development", desc: "Test your idea, learn quickly, and launch with confidence." },
        { label: "IT Staffing", href: "/services/staffing", desc: "Bring proven specialists into your team when you need them." },
        { label: "Cloud, DevOps & Integrations", href: "/services/cloud-devops-integrations", desc: "Modern infrastructure, delivery pipelines, and integrations." },
        { label: "Salesforce", href: "/services/salesforce", desc: "A CRM tailored to the way your teams actually work." },
      ],
    },
    {
      label: "About",
      dropdown: true,
      eyebrow: "OUR STORY",
      title: "Meet the people behind the progress.",
      description: "Good technology starts with good people. Get to know the team, values, and opportunities at KODY Works.",
      items: [
        { label: "Who We Are", href: "/about/who-we-are", desc: "The people, principles, and purpose behind our work." },
        { label: "Life at KODY Works", href: "/about/life-at-kody-works", desc: "A closer look at how we learn, collaborate, and grow." },
        { label: "Careers", href: "/about/jobs-at-kody-works", desc: "Find a role where your next idea can make a difference." },
      ],
    },
    {
      label: "Insights",
      dropdown: true,
      eyebrow: "IDEAS & IMPACT",
      title: "Perspectives worth putting to work.",
      description: "Explore lessons from the projects we deliver and ideas shaping what comes next.",
      items: [
        { label: "Case Studies", href: "/insights/case-studies", desc: "See how thoughtful technology solves real business challenges." },
        { label: "Articles & Ideas", href: "/insights/blogs", desc: "Fresh perspectives on technology, teams, and transformation." },
      ],
    },
    { label: "Contact Us", href: "/contact-us" },
  ];

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const bannerGif =
    pathname === "/index3"
      ? "/assets/matrix_banner.gif"
      : null;

  const bannerAlt =
    pathname === "/index3"
      ? "Matrix Banner"
      : "";

  const isBannerPage = bannerGif !== null;

  return (
    <header className="header">
      {!isBannerPage && <div className="corner-light"></div>}
      {!isBannerPage && <div className="corner-dark"></div>}

      {isBannerPage ? (
        <div className="banner-full-wrapper">
          <img
            src={bannerGif}
            alt={bannerAlt}
            className="banner-full-gif"
          />
        </div>
      ) : (
        <div className="header-top">
          <div className="logo-section">
            <Image
              src={logo}
              alt="KODY Works Logo"
              width={280}
              height={280}
              className="logo-image-header"
              priority
            />
          </div>

          <div className="company-section">
            <h1 className="company-name">
              <span className="dark">KODY</span>
              <span className="blue">Works</span>
            </h1>

            <div className="consulting-row">
              <div className="line-one"></div>
              <h2>CONSULTING</h2>
              <div className="line-one"></div>
            </div>
            <div className="consulting-row">
              <div className="line-two"></div>
              <p className="tagline">
                Delivering Technology Solutions Worldwide
              </p>
              <div className="line-two"></div>
            </div>
          </div>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      )}

      <nav
        id="primary-navigation"
        ref={navRef}
        aria-label="Main navigation"
        className={`header-nav ${isSticky ? "header-nav-fixed" : ""} ${mobileMenuOpen ? "mobile-open" : ""}`}
      >
        <ul className="nav-list">
          {menuItems.map((item) => (
            <li
              key={item.label}
              className={`nav-item ${item.dropdown ? "has-dropdown" : ""} ${openDropdown === item.label ? "open" : ""}`}
              onMouseLeave={() => item.dropdown && setOpenDropdown(null)}
            >
              {item.dropdown ? (
                <>
                  <button
                    className="nav-link dropdown-toggle"
                    onClick={() => toggleDropdown(item.label)}
                    aria-expanded={openDropdown === item.label}
                    aria-controls={`dropdown-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                    <span className="dropdown-arrow" aria-hidden="true">⌄</span>
                  </button>
                  <ul
                    id={`dropdown-${item.label.toLowerCase()}`}
                    className={`dropdown-menu ${openDropdown === item.label ? "open" : ""}`}
                  >
                    <li className="dropdown-intro">
                      <div>
                        <span className="dropdown-eyebrow">{item.eyebrow}</span>
                        <h2>{item.title}</h2>
                      </div>
                      <p>{item.description}</p>
                    </li>
                    {item.items?.map((subItem, index) => (
                      <li key={subItem.label}>
                        <Link
                          href={subItem.href}
                          className="dropdown-link"
                          onClick={() => {
                            setOpenDropdown(null);
                            setMobileMenuOpen(false);
                          }}
                        >
                          <span className="dropdown-card-top">
                            <span className="dropdown-index">{String(index + 1).padStart(2, "0")}</span>
                            <span className="dropdown-card-arrow" aria-hidden="true">↗</span>
                          </span>
                          <span className="dropdown-label">{subItem.label}</span>
                          {subItem.desc && <span className="dropdown-desc">{subItem.desc}</span>}
                        </Link>
                      </li>
                    ))}
                    <li className="dropdown-footer">
                      <span>Have a challenge in mind?</span>
                      <Link
                        href="/contact-us"
                        onClick={() => {
                          setOpenDropdown(null);
                          setMobileMenuOpen(false);
                        }}
                      >
                        Let&apos;s talk <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  </ul>
                </>
              ) : (
                <Link
                  href={item.href!}
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </li>
            ))}
          </ul>
        </nav>
    </header>
  );
};

export default Header;
