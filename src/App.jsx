import { useState } from 'react'
import './App.css'
import Header from './Component/Header'
import Header2 from './Component/Header2'
import Header3 from './Component/Header3'
import Body from './Component/Body'

function App() {
  const [count, setCount] = useState(0)

  return (
    
      <div>
      <Header/>
      <Header2/>
      <Header3/>
      <Body/>
      </div>
    
  )
}

export default App
