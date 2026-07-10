import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddProduct from './Components/AddProduct'
import Search from './Components/Search'
import Delete from './Components/Delete'
import ViewProducts from './Components/ViewProducts'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AddProduct />} />
          <Route path='search' element={<Search />} />
          <Route path='/delete' element={<Delete />} />
          <Route path='/View' element={<ViewProducts />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

