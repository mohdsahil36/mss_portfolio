"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { emailData, heroSocials } from "@/app/data/hero";
import footerSketch from "@/public/assets/footer-sketch.jpg";
import footerSketchDark from "@/public/assets/footer-sketch-dark.jpg";
import { scrollToY } from "./smooth-anchor-scroll";
import { ViewCount } from "./ViewCount";

const navigate = [
  { label: "Work", href: "/#work" },
  { label: "Impact", href: "/#impact" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];


/*
 * Footer: link rows, a hairline legal row, then the pencil sketch as the page's last element.
 */
export function SiteFooter() {
  const leadRef = useRef<HTMLDivElement>(null);

  // draw the pen underline once, when the name scrolls into view (the DOM is touched directly: no state, no re-render)
  useEffect(() => {
    const el = leadRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.inview = "true";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.inview = "true";
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-lead" ref={leadRef}>
            <p className="footer-name">
              <span className="footer-name-text">Mohd Sahil Siddiqui</span>
              <svg className="footer-underline" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d="M2 6.5 C 18 2.5, 34 9, 52 5 S 84 3.5, 98 6" pathLength="1" />
              </svg>
            </p>
            <p className="footer-lede">Thanks for stopping by. I build for the web, and I&apos;d love to hear what you&apos;re making.</p>
          </div>

          <div className="footer-cols">
            <nav aria-label="Footer" className="footer-col">
              <p className="footer-col-head">Navigate</p>
              <ul>
                {navigate.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="f-link">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Elsewhere" className="footer-col">
              <p className="footer-col-head">Elsewhere</p>
              <ul>
                {heroSocials.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="f-link">
                      <l.icon aria-hidden="true" className="f-link-icon" />
                      {l.label}
                      <FiArrowUpRight aria-hidden="true" className="f-link-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-col footer-col--contact">
              <p className="footer-col-head">Contact</p>
              <ul>
                <li>
                  <a href={emailData.href} className="f-link">
                    {emailData.href.replace("mailto:", "")}
                  </a>
                </li>
                <li className="footer-place">Bengaluru, India</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-legal-row">
          <p>© 2026 Mohd Sahil Siddiqui</p>
          <div className="footer-legal-end">
            <ViewCount />
            <button type="button" onClick={() => scrollToY(0)} className="btn">
              Back to top
              <FiArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <p className="footer-note footer-note--light">Life is short. Drink the coffee, take the long way home.</p>
      <p className="footer-note footer-note--dark">Go where the road ends and the sky begins.</p>

      <Image
        src={footerSketch}
        alt="Pencil sketch of a developer sitting on a hill above Bangalore, a laptop and books beside them"
        sizes="100vw"
        className="footer-sketch footer-sketch--light"
        decoding="async"
      />
      <Image
        src={footerSketchDark}
        alt="Pencil sketch of a rider camped beside a motorbike and fire, looking over a mountain valley under the Milky Way"
        sizes="100vw"
        className="footer-sketch footer-sketch--dark"
        decoding="async"
        unoptimized
        loading="lazy"
      />
    </footer>
  );
}
