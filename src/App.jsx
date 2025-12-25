import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProofStrip from './components/ProofStrip';
import FeaturedProjects from './components/FeaturedProjects';
import AboutSnapshot from './components/AboutSnapshot';
import CTASection from './components/CTASection';
import About from './components/About';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Courses from './components/Courses';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import Work from './components/Work';
import Contact from './components/Contact';

// App: Premium homepage structure
// Order: Hero → Proof → Featured → About Snapshot → CTA → About → Skills → Achievements → Courses → Competitive → All Projects → Contact
const App = () => (
  <div>
    <Header />
    <main>
      <Hero />
      <ProofStrip />
      <FeaturedProjects />
      <AboutSnapshot />
      <CTASection />
      <About />
      <Skills />
      <Achievements />
      <Courses />
      <CompetitiveProgramming />
      <Work />
      <Contact />
    </main>
  </div>
);

export default App;
