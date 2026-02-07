import React, { useState } from 'react'
import Navbar from './components/navbar/navbar'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/home/home'
import Placeorder from './pages/placeorder/placeorder'
import Cart from './pages/cart/cart'
import Footer from './components/footer/footer'
import LoginPoPup from './components/loginPoPup/loginPoPup'

const App = () => {

  const [showLogin,setShowLogin]=useState(false)


  return (
    <>
    {showLogin?<LoginPoPup setShowLogin={setShowLogin} />:<></>}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin}/>
      <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/cart' element={<Cart/>}/>
            <Route path='/order' element={<Placeorder/>}/>
      </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App
