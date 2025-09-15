"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center flex items-center justify-center text-center" style={{ backgroundImage: "url('/placeholder.svg')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-white p-4 md:p-8">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          A&A Queens
        </h1>
        <p className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto">
          Discover the essence of royalty with our exquisite collection of perfumes.
        </p>
        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link to="/products">Shop Now</Link>
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;