import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './componet/home'
import { FaSquareInstagram } from 'react-icons/fa6'

function App() {
  const [count, setCount] = useState(0)

 return(
  <>
  {/* <h1>My name is dy  <FaSquareInstagram /> </ h1> */}
  


  <Home/>
  </>
 )
}

export default App
