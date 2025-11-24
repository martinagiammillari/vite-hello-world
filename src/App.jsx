import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


const name = "Martina"

function App() {
  const [count, setCount] = useState(0)

  return (
    <div> <h1>vite-hello-world</h1>
    <p>questa è una prova di p</p>
    <span> <strong>questo è uno span strong</strong></span>
    <p>fatto con  &hearts; da {name} </p> 
    </div>

  )
}

export default App
