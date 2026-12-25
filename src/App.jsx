import { useState }       from 'react';

import Navbar             from "./components/navBar.jsx";
import Home               from './sections/Home';
import About              from './sections/About';
import Services           from './sections/Services';
import Skills             from './sections/Skills';
import Projects           from './sections/Projects';
import Experience         from './sections/Experience';
import Testimonials       from './sections/Testimonials';
import FAQ                from './sections/FAQ';
import Contact            from './sections/Contact';
import Footer             from './sections/Footer';
import CustomerCursor     from './components/customerCursor';
import IntroAmations     from './components/introAmations';

const App = () => {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      {!introDone && (
        <IntroAmations onFinish={() => setIntroDone(true)} />
      )}

      {introDone && (
        <div className="relative bg-black text-white">
          <CustomerCursor />
          <Navbar />
          <Home />
          <About />
          <Services />
          <Skills />
          <Projects />
          <Experience />
          <Testimonials />
          <FAQ />
          <Contact />
          <Footer/>
        </div>
      )}
    </>
  );
};

export default App;
