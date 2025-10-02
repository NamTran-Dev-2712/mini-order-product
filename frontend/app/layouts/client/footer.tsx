"use client";

import * as React from "react";
import { Facebook, Twitter, Github } from "lucide-react";
import { Link } from "react-router";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Sản phẩm", href: "/products" },
  { label: "Về chúng tôi", href: "/about" },
  { label: "Liên hệ", href: "/contact" },
];

const Footer = () => {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        {/* Logo + mô tả */}
        <div>
          <h2 className="text-xl font-bold">MyApp</h2>
          <p className="text-sm text-muted-foreground mt-2">
            Xây dựng trải nghiệm web hiện đại với Remix + shadcn/ui.
          </p>
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-2 md:items-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Social icons */}
        <div className="flex gap-4 md:justify-end">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Facebook className="h-5 w-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Twitter className="h-5 w-5" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t text-center py-4 text-xs text-muted-foreground">
        © {new Date().getFullYear()} MyApp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
