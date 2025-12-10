import { useState } from 'react'
import './App.css'
import {Salom} from "./components/Salom.jsx";
import {Hayr} from "./components/Hayr.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Salom />
      <Hayr />
    </>
  )
}

export default App
