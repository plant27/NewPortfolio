import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import OldApp from './OldApp'
import Component1 from './components/Component1'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Component1></Component1>
      <About></About>
      <Projects></Projects>
      <Experience></Experience>
      <Contact></Contact>
    </>
  )
}

export default App
