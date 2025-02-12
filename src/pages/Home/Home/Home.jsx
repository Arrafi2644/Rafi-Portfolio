import React, { useEffect } from 'react';
import Banner from '../Banner/Banner';
import { Helmet } from 'react-helmet-async';
import AOS from "aos";
import "aos/dist/aos.css";


const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration (in milliseconds)
      once: true, // Whether animation should only happen once
    });
  }, []);
  return (
    <div data-aos="zoom-in" className='scroll-smooth'>
      <Banner></Banner>

      <Helmet>
        <title>Home | Rafi Portfolio</title>
      </Helmet>
    </div>
  );
};

export default Home;