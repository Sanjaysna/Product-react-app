import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import AddProduct from './Components/AddProduct'
import Search from './Components/Search'
import Delete from './Components/Delete'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddProduct />
      <Search />
      <Delete/>
    </>
  )
}

export default App
