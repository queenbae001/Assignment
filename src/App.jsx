import React, { Component } from 'react'
import Nav from './component/Nav.jsx'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Home from './Pages/Homep'
import Form from './Pages/Form'

const App = () => {
  return (
    <>
    <Nav />
    <Routes>
      <Route path='/'element={<Home/>} />
      <Route path='/Login'element={<Login/>} />
      <Route path='/Register'element={<Register/>} />
      <Route path='/Form'element={<Form/>} />
    </Routes>
    </> 
  )
}

export default App
