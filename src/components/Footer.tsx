"use client";

import React from "react";
import { MadeWithDyad } from "./made-with-dyad";

const Footer = () => {
  return (
    <footer className="border-t bg-card text-card-foreground py-8 mt-12">
      <div className="container flex flex-col md:flex-row items-center justify-between text-center md:text-left">
        <div className="mb-4 md:mb-0">
          <h3 className="text-xl font-bold mb-2">A&A Queens</h3>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} A&A Queens. All rights reserved.
          </p>
        </div>
        <nav className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary">Privacy Policy</a>
          <a href="#" className="hover:text-primary">Terms of Service</a>
          <a href="#" className="hover:text-primary">Shipping & Returns</a>
        </nav>
      </div>
      <MadeWithDyad />
    </footer>
  );
};

export default Footer;