
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import MyCart from './pages/MyCart'
import Navbar from './components/Navbar'

function App() {
 

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/cart' element={<MyCart/>}/>
    </Routes>
    </>
  )
}

export default App
