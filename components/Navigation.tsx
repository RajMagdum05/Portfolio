"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Magnetic from "@/components/Magnetic";

const NAV_ITEMS = [
  { label: "Home", href: "#hero", id: "hero" },
  { label: "About", href: "#about", id: "about" },
  { label: "Journey", href: "#journey", id: "journey" },
  { label: "Yumyoo", href: "#yumyoo", id: "yumyoo" },
  { label: "Hearly", href: "#hearly", id: "hearly" },
  { label: "Learning", href: "#learning", id: "learning" },
  { label: "Swift", href: "#swift", id: "swift" },
  { label: "Reflection", href: "#reflection", id: "reflection" },
];

export default function Navigation() {
  const [activeId, setActiveId] = useState("hero");
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const { scrollY } = useScroll();
  const [lastScrollY, setLastScrollY] = useState(0);

  // Hide nav on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const direction = latest - lastScrollY;
    if (latest < 80) {
      setVisible(true);
    } else if (direction > 10) {
      setVisible(false); // scrolling down
    } else if (direction < -10) {
      setVisible(true); // scrolling up
    }
    setLastScrollY(latest);
  });

  // Track active section with IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // Trigger when section occupies the middle of viewport
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Header Navigation */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-40 hidden w-full px-6 py-6 md:block"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-line bg-background/30 px-6 py-3.5 backdrop-blur-lg">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            data-cursor
            className="font-serif text-lg tracking-tight text-foreground transition-opacity hover:opacity-80"
          >
            RM
          </a>

          <nav className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <div key={item.id} className="relative">
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    data-cursor
                    className={`relative z-10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider transition-colors duration-300 ${
                      isActive ? "text-background" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 z-0 rounded-full bg-foreground"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu Trigger */}
      <div className="fixed top-6 right-6 z-50 md:hidden">
        <Magnetic strength={0.4}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            data-cursor
            className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-background/50 backdrop-blur-md text-foreground focus:outline-none"
          >
            <div className="relative flex h-4 w-5 flex-col justify-between">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
                className="h-0.5 w-full bg-foreground origin-left"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="h-0.5 w-full bg-foreground"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
                className="h-0.5 w-full bg-foreground origin-left"
              />
            </div>
          </button>
        </Magnetic>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-background/90 px-8 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ delay: index * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      data-cursor
                      className="group relative flex items-center justify-between py-2 border-b border-line"
                    >
                      <span
                        className={`font-serif text-3xl transition-colors duration-300 ${
                          isActive ? "text-accent" : "text-muted group-hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-faint">
                        0{index + 1}
                      </span>
                    </a>
                  </motion.div>
                );
              })}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-10 left-8 right-8 flex justify-between font-mono text-[9px] uppercase tracking-widest text-faint"
            >
              <span>Raj Magdum</span>
              <span>© {new Date().getFullYear()}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
