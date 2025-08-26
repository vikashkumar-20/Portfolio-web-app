import { Navbar } from './Component/Navbar';
import {About} from './Component/About'
import { Project } from './Component/Project';
import { Skills } from './Component/Skills';
import {FooterContact } from './Component/FooterContact';
import './App.css'
import { Experience } from './Component/Experience';

function App(){
  return(
    <div> 
      <Navbar />
      <About />
      <Project />
      <Skills />
      <Experience />
      <FooterContact />
    </div>
  )
}

export default App