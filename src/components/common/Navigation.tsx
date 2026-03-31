"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "Map", icon: "M" },
  { href: "/about", label: "About", icon: "A" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border"
    >
      <Link href="/" className="flex items-center gap-3 group">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-sm">
          YH
        </div>
        <div>
          <span className="text-sm font-semibold text-foreground group-hover:text-accent-light transition-colors">
            김연후
          </span>
          <span className="hidden sm:inline text-xs text-muted ml-2">
            Front-end Engineer
          </span>
        </div>
      </Link>

      <div className="flex items-center gap-1">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "text-accent-light"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 bg-accent/10 rounded-lg border border-accent/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
        <a
          href="https://github.com/Yeonhoo-Kim"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 px-3 py-2 text-sm text-muted hover:text-foreground transition-colors"
        >
          GitHub
        </a>
      </div>
    </motion.nav>
  );
}
