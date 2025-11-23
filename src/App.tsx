"use client"

import { useEffect } from 'react'
import './App.css'
import * as motion from "motion/react-client"

function App() {

useEffect(() => {
  console.log("Component mounted");

  return () => {
    console.log("Component unmounted");
  };
}, []); 

  return (
    <>
      <div>
        <div>
          <motion.div animate={{ opacity: 10, transform: 10}} exit={{ opacity: 3}} className='text-3xl' >
            ABCDEFG
          </motion.div>
        </div>
      </div>
    </>
  )

}

export default App
