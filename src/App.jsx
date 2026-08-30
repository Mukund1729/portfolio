import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RedHatExperience from './components/RedHatExperience';
import FeaturedProjects from './components/FeaturedProjects';
import Work from './components/Work';
import About from './components/About';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Courses from './components/Courses';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import Contact from './components/Contact';

const App = () => (
  <div>
    <Header />
    <main>
      <Hero />
      <RedHatExperience />
      <FeaturedProjects />
      <Work />
      <About />
      <Skills />
      <Achievements />
      <Courses />
      <CompetitiveProgramming />
      <Contact />
    </main>
  </div>
);

export default App;
