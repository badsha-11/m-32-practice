import { useState } from 'react'
import Counter from './Counter'
 import Batsman from './Batsman'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
          <h1>Get started</h1>
          <Batsman></Batsman>
          <Counter></Counter>
    </>
  )
}

export default App
