'use client'
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { ProjectCarousel } from "@/components/sections/ProjectCarousel";
import { HeroScrollExperience } from "@/components/sections/HeroScrollExperience";
import React from "react";


export default function Home() {
  return (
    <div className="relative z-10">
      <HeroScrollExperience/>
      <ProjectCarousel/>
      <About/>
      <Contact/> 
    </div>
  );
}
