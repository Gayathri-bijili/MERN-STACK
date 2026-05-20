import React from 'react'
import Header from "./components/Header";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Service from "./Pages/Service";
import Parent from "./components/Parent";
import Counter from './Components/Counter';
import Signup from './assets/auth/Signup';

const App=()=>{
  return(
    <>
      <h1> Hello React</h1>
      <p> This is a simple React app </p>     
      <h1> MERN</h1>
      <h2>React js </h2>
      <Header /> 
      <Home />
      <About />
      <Contact />
      <Service />
      <Parent /> 
      <Counter />
      <Signup />
    </>
  )
}

export default App;