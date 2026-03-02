
import './App.css';
import AboutUs from './components/AboutUs';
import Expertise from './components/Expertise';
import Footer from './components/Footer';
import Header from './components/Header';

import Hero from './components/Hero';
import Projects from './components/Projects';

function App() {


  return (
    <div className="container">
       <Header/>
       <Hero />
      < Expertise/>
      < AboutUs/>
      <Projects/>
      < Footer/>
    </div>
    
  );
}

export default App;
