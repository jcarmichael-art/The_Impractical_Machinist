import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header_nav from './components/Header_nav'
import Page_content from './components/page_content'
import Footer from './components/Footer'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <Page_content/>
    </div>
    <div>
      <Footer/>
    </div>
    </>
  )
}

export default App
