"use client";
import React from "react";
import { useState } from "react";
import { Menu } from "lucide-react";
import Image from "next/image";
import Logo from "@/assets/logo.png";
import { House, NotebookPen, BookOpenText } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SearchInput from "@/components/SearchInput";

// Define the structure of a navigation item
interface NavItem {
  name: string;
  link: string;
  icon: React.ReactNode;
}

const Navigation = () => {
  const [menu, setMenu] = useState(false); // State to toggle the mobile menu

  // Navigation items for the menu
  const Nav: NavItem[] = [
    { name: "Home", link: "/", icon: <House size={20} /> },
    { name: "Pen", link: "/pen", icon: <NotebookPen size={20} /> },
    { name: "Explore", link: "/explore", icon: <BookOpenText size={20} /> },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <main className="hidden sm:flex sticky top-0 z-50 w-full border-b border-primary/30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ">
        <div className="flex items-center justify-between py-4 w-[90%] mx-auto">
          {/* Logo Section */}
          <div className="flex items-center gap-3 text-2xl font-extrabold">
            {/* Logo is commented out, but can be enabled if needed */}
            {/* <Image src={Logo} alt="Logo" width={40} /> */}
            <span className="relative text-primary duration-700 animate-pulse">
              Tale<span className="italic">Plotter</span>
            </span>
          </div>

          {/* Navigation Links and Search/Login/Signup */}
          <div className="flex items-center justify-center gap-8">
            {/* Navigation Links */}
            <ul className="flex gap-5">
              {Nav.map((item, index) => {
                return (
                  <li
                    key={index}
                    className="hover:text-primary/80 duration-500 hover:underline underline-offset-2 decoration-2 decoration-solid"
                  >
                    <Link href={item.link} className="flex items-center gap-1">
                      {item.icon}
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Search Input and Auth Buttons */}
            <div className="hidden lg:flex items-center gap-5">
              <SearchInput />
              <div className="flex items-center justify-center gap-3">
                <Link href={"/login"}>
                  <Button variant="secondary">Login</Button>
                </Link>
                <Link href={"/register"}>
                  <Button className="bg-primary border-accent">Sign Up</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Navigation */}
      <main className="flex sm:hidden sticky top-0 z-50 w-full border-b border-primary/30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex flex-col w-full">
          {/* Mobile Header with Logo and Menu Button */}
          <div className="flex items-center justify-between w-full p-4">
            <div className="text-primary/90 font-bold flex items-center gap-2">
              <Image src={Logo} alt="Logo" width={30} />
              <span className="relative text-primary">
                Tale<span className="italic">Plotter</span>
              </span>
            </div>
            {/* Menu Toggle Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                setMenu(!menu); // Toggle the menu state
              }}
            >
              <Menu className="h-4 w-4 text-primary" />
            </Button>
          </div>

          {/* Mobile Menu Content */}
          {menu && (
            <div className="bg-background w-full py-4 px-6 border-t border-primary/10">
              {/* Navigation Links */}
              <ul className="flex flex-col gap-3">
                {Nav.map((item, index) => {
                  return (
                    <li
                      key={index}
                      className="hover:text-primary duration-300"
                    >
                      <Link
                        href={item.link}
                        className="flex items-center gap-2 text-primary/70"
                      >
                        {item.icon}
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Auth Buttons */}
              <div className="flex gap-2 mt-4">
                <Link href={"/login"} className="w-full">
                  <Button variant="secondary" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link href={"/register"} className="w-full">
                  <Button className="bg-primary border-accent w-full">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Navigation;
