import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Programs from './components/Programs/Programs';
import Facilities from './components/Facilities/Facilities';
import Testimonials from './components/Testimonials/Testimonials';
import Faculty from './components/Faculty/Faculty';
import Admissions from './components/Admissions/Admissions';
import Gallery from './components/Gallery/Gallery';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Facilities />
        <Testimonials />
        <Faculty />
        <Admissions />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
