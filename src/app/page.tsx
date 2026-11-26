'use client'
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { ProjectCarousel } from "@/components/sections/ProjectCarousel";
import { Hero } from "@/components/sections/Hero";
import { ProfileReveal } from "@/components/sections/ProfileReveal";
import React from "react";


export default function Home() {
  return (
    <div className="relative z-10">
      <Hero>
        <ProfileReveal/>
      </Hero>
      <ProjectCarousel/>
      <About/>
      <Contact/> 
    </div>
  );
}
