"use client";

import Image from "next/image";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { emailData, heroSocials } from "@/app/data/hero";
import footerSketch from "@/public/assets/footer-sketch.jpg";
import { scrollToY } from "./smooth-anchor-scroll";
import { ViewCount } from "./ViewCount";

const navigate = [
  { label: "Work", href: "/#work" },
  { label: "Impact", href: "/#impact" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

const elsewhere = [{ label: "Email", href: emailData.href }, ...heroSocials.map((s) => ({ label: s.label, href: s.href }))];

/*
 * Footer: link columns in the Linear / Vercel manner (ink heading, muted links),
 * then a hairline legal row, then the pencil sketch as the page's last element.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <p className="footer-head">Let&apos;s build something together.</p>
          <button type="button" onClick={() => scrollToY(0)} className="btn">
            Back to top
            <FiArrowUp aria-hidden="true" />
          </button>
        </div>

        <div className="footer-cols">
          <nav aria-label="Footer">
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

          <nav aria-label="Elsewhere">
            <p className="footer-col-head">Elsewhere</p>
            <ul>
              {elsewhere.map((l) => {
                const external = !l.href.startsWith("mailto:");
                return (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="f-link"
                    >
                      {l.label}
                      {external ? <FiArrowUpRight aria-hidden="true" /> : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="footer-legal-row">
          <p>© 2026 Mohd Sahil Siddiqui</p>
          <ViewCount />
        </div>
      </div>

      <Image
        src={footerSketch}
        alt="Pencil sketch of a developer sitting on a hill above Bangalore, a laptop and books beside them"
        sizes="100vw"
        className="footer-sketch"
        decoding="async"
      />
    </footer>
  );
}
