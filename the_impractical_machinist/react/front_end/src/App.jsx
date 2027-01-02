import { useState } from 'react'
import Page_content from './components/page_content'


import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <Page_content/>
    </div>
    <div>
      <h1>This is a personal blog created by Jacob Carmichael</h1>
    </div>
    </>
  )
}

export default App
