import React, { useEffect } from 'react';
import Projects from '../Home/Projects/Projects';
import { Helmet } from 'react-helmet-async';
import AOS from "aos";
import "aos/dist/aos.css";

const Portfolio = () => {
    useEffect(() => {
        AOS.init({
          duration: 1000, // Animation duration (in milliseconds)
          once: true, // Whether animation should only happen once
        });
      }, []);
    return (
        <div data-aos="fade-up">
            <Projects></Projects>
            <Helmet>
                <title>Portfolio | Rafi Portfolio</title>
            </Helmet>
        </div>
    );
};

export default Portfolio;