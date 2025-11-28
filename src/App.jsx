import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [date,setDate]= useState(new Date());

useEffect(()=>{
setInterval(()=>{

  setDate(new Date());
},1000)


},[])

  return (
    <>

      <h1>CountDown</h1>
      <h2 id="date">{date.toLocaleString()}</h2>
    </>
  )
}

export default App
