import React from "react";
import Applayout from "../Layout/Applayout";
import Hero from "../Component/HomepageComponent/Hero";
import About from "../Component/About";
import Categories from "../Component/HomepageComponent/Categories";



export default function Homepage() {
  return (
    <Applayout>
        <Hero/>
        <Categories/>
        <About/>
      
    </Applayout>
  );
}
