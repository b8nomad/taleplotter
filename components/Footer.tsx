import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full sm:w-[80%] lg:w-[70%] mx-auto mt-16 p-6 pb-8 rounded-lg shadow-lg bg-primary text-center">
      <p className="text-sm text-secondary flex items-center justify-center gap-2">
        <span>Copyright © {new Date().getFullYear()} TalePlotter. All rights brewed.</span>
        <span role="img" aria-label="coffee">
          ☕
        </span>
      </p>
      <div className="flex justify-center gap-4 mt-4">
        <Link href="/about" className="text-secondary hover:underline text-sm">
          About
        </Link>
        <Link href="/contact" className="text-secondary hover:underline text-sm">
          Contact
        </Link>
        <Link href="/privacy" className="text-secondary hover:underline text-sm">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
