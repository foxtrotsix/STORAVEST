"use client";

import { useEffect } from "react";

const clamp = (value) => Math.min(1, Math.max(0, value));

export default function ScrollStory() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = [
      ...document.querySelectorAll(
        ".section:not(.about):not(.problemStory):not(.productStory) .sectionTop, .dashboardCopy, .dashboard, .serviceHead, .timeline article, .warranty, .faqGrid, .contactGrid",
      ),
    ];
    reveal.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--delay", `${(index % 4) * 70}ms`);
    });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.14 },
    );
    reveal.forEach((element) => observer.observe(element));

    if (reduced) return () => observer.disconnect();
    let frame;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty(
        "--page-progress",
        max ? scrollY / max : 0,
      );
      document.querySelectorAll("[data-scroll-story]").forEach((element) => {
        const rect = element.getBoundingClientRect();
        const progress = element.id === "top"
          ? clamp(-rect.top / rect.height)
          : clamp((innerHeight - rect.top) / (innerHeight + rect.height));
        element.style.setProperty("--story-progress", progress);
      });
      const horizontal = document.querySelector("[data-horizontal-story]");
      if (horizontal) {
        const rect = horizontal.getBoundingClientRect();
        const progress = clamp(-rect.top / (rect.height - innerHeight));
        const phase = (value, start, end) => clamp((value - start) / (end - start));
        const about = horizontal.querySelector(".aboutStory");
        const problem = horizontal.querySelector(".problemStory");
        const product = horizontal.querySelector(".productStory");
        const aboutProgress = clamp(progress / 0.24);
        const problemProgress = phase(progress, 0.32, 0.58);
        const productProgress = phase(progress, 0.66, 0.96);

        horizontal.style.setProperty(
          "--horizontal-x",
          phase(progress, 0.24, 0.32) + phase(progress, 0.58, 0.66),
        );
        about.style.setProperty("--story-progress", aboutProgress);
        about.style.setProperty("--about-move", phase(aboutProgress, 0.28, 0.48));
        about.style.setProperty("--about-copy", phase(aboutProgress, 0.5, 0.64));
        about.style.setProperty("--about-subcopy", phase(aboutProgress, 0.66, 0.8));
        about.style.setProperty("--about-stats", phase(aboutProgress, 0.82, 0.99));
        problem.style.setProperty("--story-progress", problemProgress);
        problem.style.setProperty("--problem-move", phase(problemProgress, 0.28, 0.48));
        problem.style.setProperty("--problem-copy", phase(problemProgress, 0.5, 0.64));
        problem.style.setProperty("--problem-card-1", phase(problemProgress, 0.66, 0.76));
        problem.style.setProperty("--problem-card-2", phase(problemProgress, 0.74, 0.85));
        problem.style.setProperty("--problem-card-3", phase(problemProgress, 0.83, 0.99));
        problem.style.setProperty("--problem-wave-offset", 1 - phase(problemProgress, 0.38, 0.99));
        product.style.setProperty("--story-progress", productProgress);
        product.style.setProperty("--product-move", phase(productProgress, 0.03, 0.24));
        product.style.setProperty("--product-copy", phase(productProgress, 0.26, 0.4));
        product.style.setProperty("--product-visual", phase(productProgress, 0.42, 0.62));
        product.style.setProperty("--product-feature-1", phase(productProgress, 0.64, 0.76));
        product.style.setProperty("--product-feature-2", phase(productProgress, 0.74, 0.87));
        product.style.setProperty("--product-feature-3", phase(productProgress, 0.85, 0.99));
      }
      const dashboard = document.querySelector(".dashboardSection");
      if (dashboard) {
        const panel = dashboard.querySelector(".dashboard");
        const rect = panel.getBoundingClientRect();
        const centeredTop = (innerHeight - rect.height) / 2;
        const progress = clamp(
          (innerHeight - rect.top) / (innerHeight - centeredTop),
        );
        dashboard.style.setProperty("--dashboard-progress", progress);
        dashboard.querySelectorAll("[data-counter]").forEach((counter, index) => {
          const start = index * 0.05;
          const end = 0.88 + index * 0.05;
          const local = clamp((progress - start) / (end - start));
          const shuffled = String(
            (Math.floor(local * 36) * (index + 5) + index * 31) % 100,
          ).padStart(2, "0");
          counter.textContent = local > 0.98 ? counter.dataset.counter : shuffled;
        });
        dashboard.querySelectorAll(".chartBars i").forEach((bar, index) => {
          bar.style.setProperty(
            "--bar-progress",
            clamp((progress - index * 0.015) / 0.82),
          );
        });
      }
      const faq = document.querySelector(".faqStory");
      if (faq) {
        const rect = faq.getBoundingClientRect();
        const navHeight = innerWidth <= 900 ? 74 : 88;
        const progress = clamp(
          (navHeight - rect.top) / (rect.height - innerHeight + navHeight),
        );
        const nextFaq = progress <= 0 ? -1 : Math.min(5, Math.ceil(progress * 6) - 1);
        if (faq.dataset.open !== String(nextFaq)) {
          faq.dataset.open = nextFaq;
          dispatchEvent(new CustomEvent("faq-scroll", { detail: nextFaq }));
        }
      }
      frame = null;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="scrollProgress" aria-hidden="true" />;
}
