import React from "react";
import Testimonials from "../Components/Testimonials/Testimonials";
import StatsSection from "../Components/StateSection/StateSection";
import NewsItems from "../Components/NewsItems/NewsItems";
import Hero from "../Components/Hero/Hero";
import Organizations from "../Components/Organizations/Organizations";
import Card from "../Components/Card/Card";
const Home = () => {
  return (
    <div>
      <div>
        <Hero></Hero>
        <div className="w-11/12 mx-auto my-16">
          <Organizations></Organizations>
        </div>
        <div className="my-12 w-11/12 mx-auto">
          <NewsItems></NewsItems>
        </div>
        <div className="my-12 w-11/12 mx-auto">
          <StatsSection></StatsSection>
        </div>
        <div className="w-11/12 mx-auto my-16">
          <Card></Card>
        </div>
        <div className="my-12 w-11/12 mx-auto">
          <Testimonials></Testimonials>
        </div>
      </div>
    </div>
  );
};

export default Home;
