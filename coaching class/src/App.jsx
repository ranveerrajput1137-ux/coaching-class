import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import MyProfile from './Pages/Myprofile'
import Myfees from './Pages/Myfees'
import MyAttendance from './Pages/MyAttendance'

function App() {

  return (
    <>
  <BrowserRouter>
  
    <Routes>
      {/* <Route path="/" element={<MyProfile />} />  */}
    <Route path="/" element={<Myfees />} /> 
    {/* <Route path="/" element={<MyAttendance />} />  */}
    </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
