"use client"

import { useEffect } from 'react'
import './App.css'

function App() {

useEffect(() => {
  console.log("Component mounted");

  return () => {
    console.log("Component unmounted");
  };
}, []); 

  return (
    <>
      
    </>
  )

}

export default App
