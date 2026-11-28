import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Navbar from '../Components/Navbar'
import Products from '../Components/Products'

const Routings = () => {
  return (
    <div>
        <Routes>

        <Route path='/' element={<Navbar />} /> 
        <Route path='/' element={<Products />} />

        </Routes>
    </div>
  )
}

export default Routings