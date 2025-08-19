import React from "react";
import Link from "next/link";
import { ModeToggle } from "./Toggler";
import Image from "next/image";
import { getUser } from "@/auth/server";
import { LogoutButton } from "./auth-buttons";

const Navbar = async () => {
  const user = await getUser();
  return (
    <nav className="w-full bg-background text-foreground py-6 sticky top-0 z-20 backdrop-blur-md bg-opacity-90 shadow-lg dark:shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <Image
            src="/logo.png"
            alt="Notes App Logo"
            width={40}
            height={40}
            className="rounded-full transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
          />
          <span className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
            Notes App
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <ModeToggle />
          <Link
            href="/"
            className="relative text-lg font-medium transition duration-300 hover:text-primary 
                after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-primary 
                after:left-0 after:-bottom-1 after:transition-all after:duration-300 
                hover:after:w-full"
          >
            Home
          </Link>
          <Link
            href="/features"
            className="relative text-lg font-medium transition duration-300 hover:text-primary 
              after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-primary 
              after:left-0 after:-bottom-1 after:transition-all after:duration-300 
              hover:after:w-full"
          >
            Features
          </Link>

          <Link
            href="/about"
            className="relative text-lg font-medium transition duration-300 hover:text-primary 
              after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-primary 
              after:left-0 after:-bottom-1 after:transition-all after:duration-300 
              hover:after:w-full"
          >
            About
          </Link>

          {user ? (
            <>
              <Link
                href="/profile"
                className="relative text-lg font-medium transition duration-300 hover:text-primary 
              after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-primary 
              after:left-0 after:-bottom-1 after:transition-all after:duration-300 
              hover:after:w-full"
              >
                Profile
              </Link>
              <LogoutButton />
            </>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl bg-primary text-white dark:text-black font-semibold transition-all duration-300 hover:bg-primary/90 hover:shadow-md"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
