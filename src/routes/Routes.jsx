import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Home from '../pages/Home/Home/Home';
import ProjectDetails from '../pages/ProjectDetails/ProjectDetails';
import Contact from '../pages/Contact/Contact';
import About from '../pages/About/About';
import Portfolio from '../pages/Portfolio/Portfolio';
import Skills from '../pages/Skills/Skills';

const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout></MainLayout>,
      children: [
        {
            path: '/',
            element: <Home></Home>
        },
        {
          path: '/about',
          element: <About></About>
        },
        {
          path: '/portfolio',
          element: <Portfolio></Portfolio>
        },
        {
          path: '/skills',
          element: <Skills
          ></Skills>
        },
        {
          path: '/contact',
          element: <Contact></Contact>
        },

      
        
      ],
     
    },
    {
      path: '/details/:id',
      element: <ProjectDetails></ProjectDetails>,
      loader: ({params})=>fetch(`https://my-portfolio-server-delta-kohl.vercel.app/projects/${params.id}`)

    }
  ]);

export default router;